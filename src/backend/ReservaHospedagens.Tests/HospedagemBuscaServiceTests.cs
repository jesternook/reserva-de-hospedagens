using ReservaHospedagens.Api.Common;
using ReservaHospedagens.Api.Data;
using ReservaHospedagens.Api.Modules.Hospedagens.Models;
using ReservaHospedagens.Api.Modules.Hospedagens.Repositories;
using ReservaHospedagens.Api.Modules.Hospedagens.Schemas;
using ReservaHospedagens.Api.Modules.Hospedagens.Services;
using ReservaHospedagens.Api.Modules.Reservas.Services;

namespace ReservaHospedagens.Tests
{
	public class HospedagemBuscaServiceTests : IDisposable
	{
		private readonly BancoDeTeste _banco = new();
		private readonly AppDbContext _context;
		private readonly HospedagemBuscaService _service;

		private readonly int _proprietarioId, _hospedeId;

		private static readonly DateTime Inicio = DateTime.UtcNow.Date.AddDays(30);
		private static readonly DateTime Fim = Inicio.AddDays(3);

		public HospedagemBuscaServiceTests() 
		{
			_proprietarioId = _banco.CriarUsuario(Api.Modules.Usuarios.Models.PerfilUsuario.PROPRIETARIO);
			_hospedeId = _banco.CriarUsuario(Api.Modules.Usuarios.Models.PerfilUsuario.HOSPEDE);

			_context = _banco.NovoContexto();

			var reservaRepository = new ReservaRepositorySemBloqueio(_context);
			var reservaProvider = new ReservaDisponibilidadeProvider(reservaRepository);
			var buscaRepository = new HospedagemBuscaRepository(_context, reservaProvider);

			_service = new HospedagemBuscaService(buscaRepository);
		}

		private static FiltroBuscaRequest FiltroBase() => new()
		{
			Pagina = 1,
			TamanhoPagina = 10,
		};

		[Fact]
		public async Task Busca_SemFiltros_RetornaApenasHospedagensPublicadas()
		{
			var publicada = _banco.CriarHospedagem(_proprietarioId, precoPorNoite: 200m, status: HospedagemModel.StatusHospedagem.PUBLICADO);

			_banco.CriarHospedagem(_proprietarioId, precoPorNoite: 300m, status: HospedagemModel.StatusHospedagem.PAUSADO);

			var resultado = await _service.BuscaAsync(FiltroBase());

			Assert.Equal(1, resultado.TotalRegistros);
			Assert.Contains(resultado.Hospedagens, h => h.Id == publicada);
		}

		[Fact]
		public async Task Busca_FiltraPorCidade()
		{
			var hospedagem = _banco.CriarHospedagem(_proprietarioId, cidade: "Belo Horizonte");

			_banco.CriarHospedagem(_proprietarioId, cidade: "Contagem");

			var filtro = FiltroBase();
			filtro.Cidade = "belo";

			var resultado = await _service.BuscaAsync(filtro);

			Assert.Single(resultado.Hospedagens);
			Assert.Equal(hospedagem, resultado.Hospedagens[0].Id);
		}

		[Fact]
		public async Task Busca_FiltraPorFaixaDePreco()
		{
			var detroDaFaixa = _banco.CriarHospedagem(_proprietarioId, precoPorNoite: 250m);
			_banco.CriarHospedagem(_proprietarioId, precoPorNoite: 100m);
			_banco.CriarHospedagem(_proprietarioId, precoPorNoite: 500m);

			var filtro = FiltroBase();
			filtro.PrecoMinimo = 200m;
			filtro.PrecoMaximo = 300;

			var resultado = await _service.BuscaAsync(filtro);

			Assert.Single(resultado.Hospedagens);
			Assert.Equal(detroDaFaixa, resultado.Hospedagens[0].Id);
		}

		[Fact]
		public async Task Busca_FiltraPorCapacidadeMinima()
		{
			var adequada = _banco.CriarHospedagem(_proprietarioId, capacidade: 5);
			_banco.CriarHospedagem(_proprietarioId, capacidade: 2);

			var filtro = FiltroBase();
			filtro.CapacidadeHospedes = 4;

			var resultado = await _service.BuscaAsync(filtro);

			Assert.Single(resultado.Hospedagens);
			Assert.Equal(adequada, resultado.Hospedagens[0].Id);
		}

		[Fact]
		public async Task Busca_PeriodoComBloqueio_NaoRetornaHospedagem()
		{ 
			var hospedagemBloqueada = _banco.CriarHospedagem(_proprietarioId);
			_banco.CriarBloqueio(hospedagemBloqueada, Inicio, Fim);

			var filtro = FiltroBase();
			filtro.CheckIn = Inicio;
			filtro.CheckOut = Fim;

			var resultado = await _service.BuscaAsync(filtro);

			Assert.DoesNotContain(resultado.Hospedagens, h => h.Id == hospedagemBloqueada);
		}

		[Fact]
		public async Task Busca_PeriodoComReservaConfirmada_NaoRetornaHospedagem()
		{
			var hospedagem = _banco.CriarHospedagem(_proprietarioId);

			_banco.CriarReserva(
				hospedagem, 
				_hospedeId, 
				DateOnly.FromDateTime(Inicio), 
				DateOnly.FromDateTime(Fim),
				Api.Modules.Reservas.Models.StatusReserva.CONFIRMADA);

			var filtro = FiltroBase();
			filtro.CheckIn = Inicio;
			filtro.CheckOut = Fim;

			var resultado = await _service.BuscaAsync(filtro);

			Assert.DoesNotContain(resultado.Hospedagens, h => h.Id == hospedagem);
		}

		[Fact]
		public async Task Busca_PeriodoAdjacenteAoCheckOut_RetornaHospedagem()
		{
			var hospedagem = _banco.CriarHospedagem(_proprietarioId);

			var reservaInicio = Inicio;
			var reservaFim = Inicio.AddDays(3);

			_banco.CriarReserva(
				hospedagem,
				_hospedeId,
				DateOnly.FromDateTime(reservaInicio),
				DateOnly.FromDateTime(reservaFim),
				Api.Modules.Reservas.Models.StatusReserva.CONFIRMADA);

			var filtro = FiltroBase();
			filtro.CheckIn = reservaFim;
			filtro.CheckOut = reservaFim.AddDays(2);

			var resultado = await _service.BuscaAsync(filtro);

			Assert.Contains(resultado.Hospedagens, h => h.Id == hospedagem);
		}

		[Fact]
		public async Task Busca_CheckOutAnteriorAoCheckIn_Retorna400()
		{
			var filtro = FiltroBase();
			filtro.CheckIn = Inicio;
			filtro.CheckOut = Inicio.AddDays(-1);

			var erro = await Assert.ThrowsAsync<ApiException>(
				() => _service.BuscaAsync(filtro));

			Assert.Equal(400, erro.StatusCode);
			Assert.Equal("REGRA_DE_NEGOCIO", erro.Erro);
		}


		public void Dispose()
		{
			_context.Dispose();
			_banco.Dispose();
		}
	}
}
