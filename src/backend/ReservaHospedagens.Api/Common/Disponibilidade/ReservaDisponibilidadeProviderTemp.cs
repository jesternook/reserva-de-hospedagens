
namespace ReservaHospedagens.Api.Common.Disponibilidade
{
	//service temporario até implementacao do modulo de reserva
	public class ReservaDisponibilidadeProviderTemp : IReservaDisponibilidadeProvider
	{
		public Task<List<PeriodoIndisponivelResponse>> BuscarReservasAsync(int hospedagemId, DateTime inicio, DateTime fim)
		{
			return Task.FromResult(new List<PeriodoIndisponivelResponse>());
		}

		public Task<bool> ExisteReservaConflitanteAsync(int hospedagemId, DateTime checkIn, DateTime checkOut)
		{
			return Task.FromResult(false);
		}
	}
}
