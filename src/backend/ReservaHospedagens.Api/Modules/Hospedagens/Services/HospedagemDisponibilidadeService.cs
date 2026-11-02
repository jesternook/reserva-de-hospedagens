using ReservaHospedagens.Api.Common;
using ReservaHospedagens.Api.Common.Disponibilidade;
using ReservaHospedagens.Api.Modules.Hospedagens.Repositories;
using ReservaHospedagens.Api.Modules.Hospedagens.Schemas;

namespace ReservaHospedagens.Api.Modules.Hospedagens.Services
{
	public class HospedagemDisponibilidadeService : IHospedagemDisponibilidadeService
	{
		private readonly IHospedagemDisponibilidadeRepository _repository;
		private readonly IReservaDisponibilidadeProvider _reservaProvider;

		public HospedagemDisponibilidadeService(IHospedagemDisponibilidadeRepository repository, IReservaDisponibilidadeProvider reservaProvider)
		{
			_repository = repository;
			_reservaProvider = reservaProvider;
		}

		private static DateTime HojeNoFusoDoNegocio()
		{
			var idFuso = OperatingSystem.IsWindows()
				? "E. South America Standard Time"
				: "America/Sao_Paulo";

			var fuso = TimeZoneInfo.FindSystemTimeZoneById(idFuso);

			return TimeZoneInfo
				.ConvertTimeFromUtc(DateTime.UtcNow, fuso)
				.Date;
		}

		//metodo de uso interno para verificar se existe conflito de datas antes da criação/alteracao de bloqueios e reservas
		public async Task<bool> ExisteConflitosAsync(int hospedagemId, DateTime inicio, DateTime fim)
		{
			if (fim.Date <= inicio.Date)
			{
				throw new ApiException(
					StatusCodes.Status400BadRequest,
					"REGRA_DE_NEGOCIO",
					"Data final inválida.");
			}

			var bloqueio = await _repository.ExisteBloqueiosConflitantesAsync(hospedagemId, inicio, fim);

			if (bloqueio)
				return true;

			var reserva = await _reservaProvider.ExisteReservaConflitanteAsync(hospedagemId, inicio, fim);

			return reserva;
		}

		//metodo para listar periodos indisponiveis: bloqueios do proprietario e reservas CONFIRMADA
		public async Task<DisponibilidadeHospedagemResponse?> GetPeriodosIndisponiveisAsync(int hospedagemId, DisponibilidadeCalendarioRequest request)
		{
			var hospedagemExiste = await _repository.HospedagemPublicadaExisteAsync(hospedagemId);

			if (!hospedagemExiste)
				return null;

			var hoje = HojeNoFusoDoNegocio();
			var limite = hoje.AddMonths(6);

			var inicio = request.Inicio?.Date ?? hoje;
			var fim = request.Fim?.Date ?? limite;

			if (fim > limite || inicio > limite)
			{
				throw new ApiException(
					StatusCodes.Status400BadRequest,
					"REGRA_DE_NEGOCIO",
					"Data além do limite.");
			}

			if (inicio < hoje)
			{
				throw new ApiException(
					StatusCodes.Status400BadRequest,
					"REGRA_DE_NEGOCIO",
					"Data inicial inválida.");
			}

			if (fim <= inicio)
			{
				throw new ApiException(
					StatusCodes.Status400BadRequest,
					"REGRA_DE_NEGOCIO",
					"Data final inválida.");
			}

			var bloqueios = await _repository.BuscarBloqueiosAsync(hospedagemId, inicio, fim) ;

			var bloqueiosDto = bloqueios.Select(b => new PeriodoIndisponivelResponse
			{
				DataInicio = b.DataInicio,
				DataFim = b.DataFim,
				Origem = OrigemIndisponibilidade.BLOQUEIO
			})
			.ToList();

			var reservas = await _reservaProvider.BuscarReservasAsync(hospedagemId, inicio, fim);

			var periodos = bloqueiosDto
				.Concat(reservas)
				.OrderBy(p => p.DataInicio)
				.ToList();


			return new DisponibilidadeHospedagemResponse
			{
				HospedagemId = hospedagemId,
				Inicio = inicio,
				Fim = fim,
				PeriodosIndisponiveis = periodos
					.Select(p => new PeriodoIndisponivelResponse
					{
						DataInicio = p.DataInicio,
						DataFim = p.DataFim,
						Origem = p.Origem
					})
					.ToList(),
			};
		}
	}
}
