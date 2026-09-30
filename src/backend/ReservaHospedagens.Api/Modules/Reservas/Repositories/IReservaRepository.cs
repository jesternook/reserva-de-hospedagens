using Microsoft.EntityFrameworkCore.Storage;
using ReservaHospedagens.Api.Modules.Hospedagens.Models;
using ReservaHospedagens.Api.Modules.Reservas.Models;

namespace ReservaHospedagens.Api.Modules.Reservas.Repositories;

public interface IReservaRepository
{
    Task<IDbContextTransaction> IniciarTransacaoAsync();
    Task<HospedagemModel?> ObterHospedagemComBloqueioDeLinhaAsync(int hospedagemId);
    Task<ReservaModel?> ObterPorIdAsync(int id);
    Task<IEnumerable<ReservaModel>> ListarDoUsuarioAsync(int usuarioId, StatusReserva? status);
    Task<List<ReservaModel>> ListarConfirmadasNoPeriodoAsync(int hospedagemId, DateTime inicio, DateTime fim);
    Task<bool> ExisteConfirmadaNoPeriodoAsync(int hospedagemId, DateTime inicio, DateTime fim);
    IQueryable<int> HospedagensComConfirmadaNoPeriodo(DateTime inicio, DateTime fim);
    Task AdicionarAsync(ReservaModel reserva);
    Task AtualizarAsync(ReservaModel reserva);
}
