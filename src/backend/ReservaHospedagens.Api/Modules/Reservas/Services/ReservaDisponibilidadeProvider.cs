using ReservaHospedagens.Api.Common.Disponibilidade;
using ReservaHospedagens.Api.Modules.Reservas.Repositories;

namespace ReservaHospedagens.Api.Modules.Reservas.Services;

// Implementação do contrato de disponibilidade a partir das reservas CONFIRMADA.
public class ReservaDisponibilidadeProvider : IReservaDisponibilidadeProvider
{
    private readonly IReservaRepository _repository;

    public ReservaDisponibilidadeProvider(IReservaRepository repository)
    {
        _repository = repository;
    }

    public async Task<List<PeriodoIndisponivelResponse>> BuscarReservasAsync(int hospedagemId, DateTime inicio, DateTime fim)
    {
        var reservas = await _repository.ListarConfirmadasNoPeriodoAsync(hospedagemId, inicio, fim);

        return reservas.Select(r => new PeriodoIndisponivelResponse
        {
            DataInicio = r.CheckIn,
            DataFim = r.CheckOut,
            Origem = OrigemIndisponibilidade.RESERVA
        }).ToList();
    }

    public Task<bool> ExisteReservaConflitanteAsync(int hospedagemId, DateTime checkIn, DateTime checkOut) =>
        _repository.ExisteConfirmadaNoPeriodoAsync(hospedagemId, checkIn, checkOut);

    public IQueryable<int> HospedagensComReservaNoPeriodo(DateTime inicio, DateTime fim) =>
        _repository.HospedagensComConfirmadaNoPeriodo(inicio, fim);
}
