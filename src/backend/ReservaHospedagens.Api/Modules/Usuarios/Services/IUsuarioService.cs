using ReservaHospedagens.Api.Modules.Usuarios.Schemas;

namespace ReservaHospedagens.Api.Modules.Usuarios.Services;

public interface IUsuarioService
{
    Task<UsuarioResponse> RegistrarAsync(RegistrarUsuarioRequest request);
    Task<UsuarioResponse> ObterPorIdAsync(int id, int usuarioLogadoId);
    Task<UsuarioResponse> AtualizarAsync(int id, AtualizarUsuarioRequest request, int usuarioLogadoId);
    Task AlterarSenhaAsync(int id, AlterarSenhaRequest request, int usuarioLogadoId);
    Task ExcluirAsync(int id, int usuarioLogadoId);
}
