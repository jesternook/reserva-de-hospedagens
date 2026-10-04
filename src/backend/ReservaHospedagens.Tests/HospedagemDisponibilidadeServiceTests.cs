using ReservaHospedagens.Api.Common.Disponibilidade;
using ReservaHospedagens.Api.Data;
using ReservaHospedagens.Api.Modules.Hospedagens.Repositories;
using ReservaHospedagens.Api.Modules.Hospedagens.Schemas;
using ReservaHospedagens.Api.Modules.Hospedagens.Services;
using ReservaHospedagens.Api.Modules.Reservas.Services;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net.NetworkInformation;
using System.Text;
using System.Threading.Tasks;

namespace ReservaHospedagens.Tests
{
	public class HospedagemDisponibilidadeServiceTests : IDisposable
	{
		private readonly BancoDeTeste _banco = new();
		private readonly AppDbContext _context;
		private readonly HospedagemDisponibilidadeService _service;

		private readonly int _proprietarioId;
		private readonly int _hospedeId;
		private readonly int _hospedagemId;

		private static readonly DateTime Inicio = DateTime.UtcNow.Date.AddDays(30);
		private static readonly DateTime Fim = Inicio.AddDays(3);

		public HospedagemDisponibilidadeServiceTests()
		{
			_proprietarioId = _banco.CriarUsuario(Api.Modules.Usuarios.Models.PerfilUsuario.PROPRIETARIO);
			_hospedeId = _banco.CriarUsuario(Api.Modules.Usuarios.Models.PerfilUsuario.HOSPEDE);
			_hospedagemId = _banco.CriarHospedagem(_proprietarioId);
			_context = _banco.NovoContexto();

			var reservaRepository = new ReservaRepositorySemBloqueio(_context);
			var reservaProvider = new ReservaDisponibilidadeProvider(reservaRepository);
			_service = new HospedagemDisponibilidadeService(new HospedagemDisponibilidadeRepository(_context), reservaProvider);
		}

		private static DisponibilidadeCalendarioRequest Periodo() => new()
		{
			Inicio = Inicio,
			Fim = Fim
		};

		[Fact]
		public async Task Disponibilidade_ComBloqueio_RetornaPeriodoIndisponivel()
		{
			_banco.CriarBloqueio(_hospedagemId, Inicio, Fim, "Manutenção");

			var resultado = await _service.GetPeriodosIndisponiveisAsync(_hospedagemId, Periodo());

			Assert.NotNull(resultado);

			var periodo = Assert.Single(resultado!.PeriodosIndisponiveis);

			Assert.Equal(Inicio, periodo.DataInicio);
			Assert.Equal(Fim, periodo.DataFim);
			Assert.Equal(OrigemIndisponibilidade.BLOQUEIO, periodo.Origem);

		}

		[Fact]
		public async Task Disponibilidade_ComReservaConfirmada_RetornaPeriodoIndisponivel()
		{
			_banco.CriarReserva(
				_hospedagemId,
				_hospedeId,
				DateOnly.FromDateTime(Inicio),
				DateOnly.FromDateTime(Fim),
				Api.Modules.Reservas.Models.StatusReserva.CONFIRMADA);

			var resultado = await _service.GetPeriodosIndisponiveisAsync(_hospedagemId, Periodo());

			Assert.NotNull(resultado);
			Assert.Contains(resultado!.PeriodosIndisponiveis, 
				p => p.DataInicio == Inicio && p.DataFim == Fim);
		}

		[Fact]
		public async Task Disponibilidade_ComReservaCancelada_NaoRetornaDisponibilidade()
		{
			_banco.CriarReserva(
				_hospedagemId,
				_hospedeId,
				DateOnly.FromDateTime(Inicio),
				DateOnly.FromDateTime(Fim),
				Api.Modules.Reservas.Models.StatusReserva.CANCELADA);

			var resultado = await _service.GetPeriodosIndisponiveisAsync(_hospedagemId, Periodo());

			Assert.NotNull(resultado);
			Assert.Empty(resultado!.PeriodosIndisponiveis);

		}

		[Fact]
		public async Task Disponibilidade_HospedagemInexistente_RetornaNull()
		{
			var resultado = await _service.GetPeriodosIndisponiveisAsync(int.MaxValue, Periodo());

			Assert.Null(resultado);

		}

		public void Dispose()
		{
			_context.Dispose();
			_banco.Dispose();
		}
	}
}
