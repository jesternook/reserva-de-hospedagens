using ReservaHospedagens.Api.Common;
using ReservaHospedagens.Api.Modules.Usuarios.Repositories;
using ReservaHospedagens.Api.Modules.Usuarios.Schemas;

namespace ReservaHospedagens.Api.Modules.Usuarios.Services;

public class AuthService(IUsuarioRepository repository, ITokenService tokenService, JwtSettings jwtSettings) : IAuthService
{
    public async Task<LoginResponse> LoginAsync(LoginRequest request)
    {
        var usuario = await repository.ObterPorEmailAsync(request.Email);

        // Mensagem idêntica para e-mail inexistente e senha incorreta (evita enumeração de usuários).
        if (usuario is null || !BCrypt.Net.BCrypt.Verify(request.Senha, usuario.SenhaHash))
            throw new ApiException(StatusCodes.Status401Unauthorized, "CREDENCIAIS_INVALIDAS", "E-mail ou senha incorretos.");

        return new LoginResponse(
            tokenService.GerarToken(usuario),
            jwtSettings.ExpiresInSeconds,
            new UsuarioResumo(usuario.Id, usuario.Nome, usuario.Perfil.ToString()));
    }
}
