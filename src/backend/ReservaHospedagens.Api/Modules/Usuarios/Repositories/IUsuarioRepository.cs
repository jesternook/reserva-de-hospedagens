using ReservaHospedagens.Api.Modules.Usuarios.Models;

namespace ReservaHospedagens.Api.Modules.Usuarios.Repositories;

public interface IUsuarioRepository
{
    Task<UsuarioModel?> ObterPorEmailAsync(string email);
    Task<bool> EmailExisteAsync(string email);
    Task<UsuarioModel> AdicionarAsync(UsuarioModel usuario);
}
