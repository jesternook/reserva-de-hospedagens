using ReservaHospedagens.Api.Modules.Usuarios.Models;

namespace ReservaHospedagens.Api.Modules.Usuarios.Services;

public interface ITokenService
{
    string GerarToken(UsuarioModel usuario);
}
