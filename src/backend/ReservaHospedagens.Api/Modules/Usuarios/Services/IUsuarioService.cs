using ReservaHospedagens.Api.Modules.Usuarios.Schemas;

namespace ReservaHospedagens.Api.Modules.Usuarios.Services;

public interface IUsuarioService
{
    Task<UsuarioResponse> RegistrarAsync(RegistrarUsuarioRequest request);
}
