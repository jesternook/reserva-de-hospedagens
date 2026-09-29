using ReservaHospedagens.Api.Modules.Hospedagens.Models;
using ReservaHospedagens.Api.Modules.Reservas.Models;

namespace ReservaHospedagens.Api.Modules.Reservas.Repositories;

public interface IReservaRepository
{
    Task<HospedagemModel?> ObterHospedagemAsync(int hospedagemId);
    Task<ReservaModel?> ObterPorIdAsync(int id);
    Task<IEnumerable<ReservaModel>> ListarDoUsuarioAsync(int usuarioId, StatusReserva? status);
    Task AdicionarAsync(ReservaModel reserva);
    Task AtualizarAsync(ReservaModel reserva);
}
