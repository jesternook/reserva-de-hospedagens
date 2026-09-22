namespace ReservaHospedagens.Api.Common.Disponibilidade
{
	//interface temporaria para contrato de service de reserva
	public interface IReservaDisponibilidadeProvider
	{
		Task<List<PeriodoIndisponivelResponse>> BuscarReservasAsync(int hospedagemId, DateTime inicio, DateTime fim);
		Task<bool> ExisteReservaConflitanteAsync(int hospedagemId, DateTime checkIn, DateTime checkOut);
	}
}
	