using ReservaHospedagens.Api.Modules.Usuarios.Models;

namespace ReservaHospedagens.Api.Modules.Usuarios.Repositories;

public interface IUsuarioRepository
{
    // Leituras ignoram usuários excluídos logicamente (ExcluidoEm preenchido).
    Task<UsuarioModel?> ObterPorIdAsync(int id);
    Task<UsuarioModel?> ObterPorEmailAsync(string email);
    Task<bool> EmailExisteAsync(string email, int? ignorarUsuarioId = null);
    Task<UsuarioModel> AdicionarAsync(UsuarioModel usuario);
    Task AtualizarAsync(UsuarioModel usuario);

    // Vínculos que impedem a exclusão da conta.
    Task<bool> PossuiReservaConfirmadaAtivaAsync(int usuarioId, DateTime hoje);
    Task<bool> PossuiHospedagemNaoExcluidaAsync(int usuarioId);
}
