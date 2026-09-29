using ReservaHospedagens.Api.Modules.Reservas.Models;
using ReservaHospedagens.Api.Modules.Reservas.Schemas;

namespace ReservaHospedagens.Api.Modules.Reservas.Services;

public interface IReservaService
{
    Task<ReservaResponse> CriarAsync(CriarReservaRequest request, int hospedeId);
    Task<IEnumerable<ReservaResponse>> ListarAsync(int usuarioId, StatusReserva? status);
    Task<ReservaResponse> ObterPorIdAsync(int id, int usuarioId);
    Task<ReservaResponse> CancelarAsync(int id, int usuarioId);
}
