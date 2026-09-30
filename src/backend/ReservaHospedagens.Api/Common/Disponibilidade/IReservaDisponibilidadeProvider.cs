namespace ReservaHospedagens.Api.Common.Disponibilidade
{
	// Contrato pelo qual Busca e Disponibilidade leem as reservas sem depender do módulo de Reservas.
	// Implementado por Reservas. Só reservas CONFIRMADA ocupam a agenda, e todo período é
	// semiaberto [inicio, fim): o dia de fim fica livre.
	public interface IReservaDisponibilidadeProvider
	{
		Task<List<PeriodoIndisponivelResponse>> BuscarReservasAsync(int hospedagemId, DateTime inicio, DateTime fim);
		Task<bool> ExisteReservaConflitanteAsync(int hospedagemId, DateTime checkIn, DateTime checkOut);

		// Consulta composta (não executada) dos ids de hospedagem com reserva no período, para a busca
		// filtrar na mesma instrução SQL, com paginação, sem uma consulta por hospedagem.
		IQueryable<int> HospedagensComReservaNoPeriodo(DateTime inicio, DateTime fim);
	}
}
