using Microsoft.EntityFrameworkCore;
using ReservaHospedagens.Api.Common;
using ReservaHospedagens.Api.Modules.Usuarios.Models;
using ReservaHospedagens.Api.Modules.Usuarios.Repositories;
using ReservaHospedagens.Api.Modules.Usuarios.Schemas;

namespace ReservaHospedagens.Api.Modules.Usuarios.Services;

public class UsuarioService(IUsuarioRepository repository) : IUsuarioService
{
    private const int BcryptWorkFactor = 12;

    public async Task<UsuarioResponse> RegistrarAsync(RegistrarUsuarioRequest request)
    {
        if (await repository.EmailExisteAsync(request.Email))
            throw EmailJaCadastrado();

        var usuario = new UsuarioModel
        {
            Nome = request.Nome,
            Email = request.Email,
            SenhaHash = BCrypt.Net.BCrypt.HashPassword(request.Senha, BcryptWorkFactor),
            Perfil = Enum.Parse<PerfilUsuario>(request.Perfil),
        };

        try
        {
            await repository.AdicionarAsync(usuario);
        }
        catch (DbUpdateException)
        {
            // Corrida entre a checagem de e-mail e o insert: o índice único resolve.
            throw EmailJaCadastrado();
        }

        return new UsuarioResponse(usuario.Id, usuario.Nome, usuario.Email, usuario.Perfil.ToString());
    }

    private static ApiException EmailJaCadastrado() =>
        new(StatusCodes.Status409Conflict, "EMAIL_JA_CADASTRADO", "Já existe um usuário cadastrado com este e-mail.");
}
