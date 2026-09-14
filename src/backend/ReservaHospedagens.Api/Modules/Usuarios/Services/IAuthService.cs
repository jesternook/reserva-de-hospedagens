using ReservaHospedagens.Api.Modules.Usuarios.Schemas;

namespace ReservaHospedagens.Api.Modules.Usuarios.Services;

public interface IAuthService
{
    Task<LoginResponse> LoginAsync(LoginRequest request);
}
