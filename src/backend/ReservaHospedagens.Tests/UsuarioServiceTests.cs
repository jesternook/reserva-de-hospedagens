using ReservaHospedagens.Api.Common;
using ReservaHospedagens.Api.Data;
using ReservaHospedagens.Api.Modules.Usuarios.Models;
using ReservaHospedagens.Api.Modules.Usuarios.Repositories;
using ReservaHospedagens.Api.Modules.Usuarios.Schemas;
using ReservaHospedagens.Api.Modules.Usuarios.Services;

namespace ReservaHospedagens.Tests;

public class UsuarioServiceTests : IDisposable
{
    private const string Senha = "senha_forte_123";

    private readonly BancoDeTeste _banco = new();
    private readonly AppDbContext _contexto;
    private readonly UsuarioService _service;

    public UsuarioServiceTests()
    {
        _contexto = _banco.NovoContexto();
        _service = new UsuarioService(new UsuarioRepository(_contexto));
    }

    private static RegistrarUsuarioRequest Pedido(string email = "ana.souza@teste.local", string perfil = "HOSPEDE") =>
        new() { Nome = "Ana Souza", Email = email, Senha = Senha, Perfil = perfil };

    [Fact]
    public async Task Registrar_DadosValidos_PersisteApenasOHashBcryptDaSenha()
    {
        var usuario = await _service.RegistrarAsync(Pedido());

        Assert.Equal("Ana Souza", usuario.Nome);
        Assert.Equal("HOSPEDE", usuario.Perfil);

        using var leitura = _banco.NovoContexto();
        var salvo = leitura.Usuarios.Single(u => u.Id == usuario.Id);
        Assert.NotEqual(Senha, salvo.SenhaHash);
        Assert.StartsWith("$2", salvo.SenhaHash);
        Assert.True(BCrypt.Net.BCrypt.Verify(Senha, salvo.SenhaHash));
        Assert.Equal(PerfilUsuario.HOSPEDE, salvo.Perfil);
    }

    [Fact]
    public async Task Registrar_PerfilProprietario_PersisteOPerfilInformado()
    {
        var usuario = await _service.RegistrarAsync(Pedido(perfil: "PROPRIETARIO"));

        Assert.Equal("PROPRIETARIO", usuario.Perfil);
        using var leitura = _banco.NovoContexto();
        Assert.Equal(PerfilUsuario.PROPRIETARIO, leitura.Usuarios.Single(u => u.Id == usuario.Id).Perfil);
    }

    [Fact]
    public async Task Registrar_EmailJaCadastrado_Retorna409SemCriarSegundoUsuario()
    {
        await _service.RegistrarAsync(Pedido());

        var erro = await Assert.ThrowsAsync<ApiException>(() => _service.RegistrarAsync(Pedido(perfil: "PROPRIETARIO")));

        Assert.Equal(409, erro.StatusCode);
        Assert.Equal("EMAIL_JA_CADASTRADO", erro.Erro);
        using var leitura = _banco.NovoContexto();
        Assert.Equal(1, leitura.Usuarios.Count(u => u.Email == "ana.souza@teste.local"));
    }

    // Corrida entre a checagem de e-mail e o insert: só o índice único do banco detecta a duplicidade.
    [Fact]
    public async Task Registrar_EmailDuplicadoDetectadoSoNoInsert_Retorna409()
    {
        await _service.RegistrarAsync(Pedido());
        var semChecagem = new UsuarioService(new UsuarioRepositorySemChecagemDeEmail(_banco.NovoContexto()));

        var erro = await Assert.ThrowsAsync<ApiException>(() => semChecagem.RegistrarAsync(Pedido()));

        Assert.Equal(409, erro.StatusCode);
        Assert.Equal("EMAIL_JA_CADASTRADO", erro.Erro);
    }

    public void Dispose()
    {
        _contexto.Dispose();
        _banco.Dispose();
    }

    private sealed class UsuarioRepositorySemChecagemDeEmail(AppDbContext contexto) : IUsuarioRepository
    {
        private readonly UsuarioRepository _real = new(contexto);

        public Task<UsuarioModel?> ObterPorEmailAsync(string email) => _real.ObterPorEmailAsync(email);
        public Task<bool> EmailExisteAsync(string email) => Task.FromResult(false);
        public Task<UsuarioModel> AdicionarAsync(UsuarioModel usuario) => _real.AdicionarAsync(usuario);
    }
}
