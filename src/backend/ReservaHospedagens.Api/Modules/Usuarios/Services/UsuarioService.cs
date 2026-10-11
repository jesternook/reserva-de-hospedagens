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

        return Mapear(usuario);
    }

    public async Task<UsuarioResponse> ObterPorIdAsync(int id, int usuarioLogadoId) =>
        Mapear(await ObterProprioUsuarioAsync(id, usuarioLogadoId));

    public async Task<UsuarioResponse> AtualizarAsync(int id, AtualizarUsuarioRequest request, int usuarioLogadoId)
    {
        var usuario = await ObterProprioUsuarioAsync(id, usuarioLogadoId);

        if (await repository.EmailExisteAsync(request.Email, ignorarUsuarioId: usuario.Id))
            throw EmailJaCadastrado();

        usuario.Nome = request.Nome;
        usuario.Email = request.Email;

        try
        {
            await repository.AtualizarAsync(usuario);
        }
        catch (DbUpdateException)
        {
            throw EmailJaCadastrado();
        }

        return Mapear(usuario);
    }

    public async Task AlterarSenhaAsync(int id, AlterarSenhaRequest request, int usuarioLogadoId)
    {
        var usuario = await ObterProprioUsuarioAsync(id, usuarioLogadoId);

        if (!BCrypt.Net.BCrypt.Verify(request.SenhaAtual, usuario.SenhaHash))
            throw new ApiException(StatusCodes.Status400BadRequest, "SENHA_ATUAL_INCORRETA", "A senha atual informada está incorreta.");

        usuario.SenhaHash = BCrypt.Net.BCrypt.HashPassword(request.NovaSenha, BcryptWorkFactor);
        await repository.AtualizarAsync(usuario);
    }

    public async Task ExcluirAsync(int id, int usuarioLogadoId)
    {
        var usuario = await ObterProprioUsuarioAsync(id, usuarioLogadoId);
        var agora = DateTime.UtcNow;

        if (await repository.PossuiReservaConfirmadaAtivaAsync(usuario.Id, agora.Date))
            throw new ApiException(
                StatusCodes.Status409Conflict,
                "USUARIO_POSSUI_RESERVAS_ATIVAS",
                "O usuário possui reservas confirmadas ativas; cancele-as antes de excluir a conta.");

        if (await repository.PossuiHospedagemNaoExcluidaAsync(usuario.Id))
            throw new ApiException(
                StatusCodes.Status409Conflict,
                "USUARIO_POSSUI_HOSPEDAGENS_ATIVAS",
                "O usuário possui hospedagens cadastradas; exclua-as antes de excluir a conta.");

        // Exclusão lógica com anonimização: o histórico de reservas e avaliações continua apontando
        // para o registro, mas sem dados pessoais, e o e-mail fica livre para um novo cadastro.
        usuario.ExcluidoEm = agora;
        usuario.Nome = "Usuário removido";
        usuario.Email = $"removido-{usuario.Id}@usuario.invalido";
        await repository.AtualizarAsync(usuario);
    }

    // Só o próprio usuário acessa a sua conta: a posse é checada antes da leitura para não revelar
    // se o id existe. Um token válido de conta já excluída recebe 404.
    private async Task<UsuarioModel> ObterProprioUsuarioAsync(int id, int usuarioLogadoId)
    {
        if (id != usuarioLogadoId)
            throw new ApiException(StatusCodes.Status403Forbidden, "ACESSO_NEGADO", "Usuário não possui permissão para acessar esta conta.");

        return await repository.ObterPorIdAsync(id)
            ?? throw new ApiException(StatusCodes.Status404NotFound, "USUARIO_NAO_ENCONTRADO", "Usuário não encontrado.");
    }

    private static UsuarioResponse Mapear(UsuarioModel usuario) =>
        new(usuario.Id, usuario.Nome, usuario.Email, usuario.Perfil.ToString());

    private static ApiException EmailJaCadastrado() =>
        new(StatusCodes.Status409Conflict, "EMAIL_JA_CADASTRADO", "Já existe um usuário cadastrado com este e-mail.");
}
