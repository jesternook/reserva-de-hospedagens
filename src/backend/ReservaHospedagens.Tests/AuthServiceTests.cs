using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using Microsoft.IdentityModel.Tokens;
using ReservaHospedagens.Api.Common;
using ReservaHospedagens.Api.Data;
using ReservaHospedagens.Api.Modules.Usuarios.Models;
using ReservaHospedagens.Api.Modules.Usuarios.Repositories;
using ReservaHospedagens.Api.Modules.Usuarios.Schemas;
using ReservaHospedagens.Api.Modules.Usuarios.Services;

namespace ReservaHospedagens.Tests;

public class AuthServiceTests : IDisposable
{
    private const string Email = "ana.souza@teste.local";
    private const string Senha = "senha_forte_123";

    private static readonly JwtSettings Jwt = new()
    {
        Secret = "chave-de-teste-exclusiva-da-suite-xunit-0123456789",
        Issuer = "ReservaHospedagens.Api",
        Audience = "ReservaHospedagens.Clientes",
        ExpiresInSeconds = 3600,
    };

    private readonly BancoDeTeste _banco = new();
    private readonly AppDbContext _contexto;
    private readonly AuthService _service;
    private readonly int _proprietarioId;

    public AuthServiceTests()
    {
        _proprietarioId = _banco.CriarUsuario(PerfilUsuario.PROPRIETARIO, Email, Senha);

        _contexto = _banco.NovoContexto();
        _service = new AuthService(new UsuarioRepository(_contexto), new TokenService(Jwt), Jwt);
    }

    // Validação idêntica à do middleware JwtBearer configurado em Program.cs.
    private static ClaimsPrincipal Validar(string token) =>
        new JwtSecurityTokenHandler().ValidateToken(token, Jwt.CriarParametrosDeValidacao(), out _);

    private UsuarioModel Proprietario() => _contexto.Usuarios.Single(u => u.Id == _proprietarioId);

    // 1. Login

    [Fact]
    public async Task Login_CredenciaisValidas_RetornaTokenComExpiracaoEResumoDoUsuario()
    {
        var resposta = await _service.LoginAsync(new LoginRequest { Email = Email, Senha = Senha });

        Assert.Equal(Jwt.ExpiresInSeconds, resposta.ExpiresIn);
        Assert.Equal(_proprietarioId, resposta.Usuario.Id);
        Assert.Equal("Usuário PROPRIETARIO", resposta.Usuario.Nome);
        Assert.Equal("PROPRIETARIO", resposta.Usuario.Perfil);
        Assert.Equal(3, resposta.Token.Split('.').Length);
    }

    [Fact]
    public async Task Login_TokenEmitido_EhAceitoPelaValidacaoDaApiComSubERole()
    {
        var resposta = await _service.LoginAsync(new LoginRequest { Email = Email, Senha = Senha });

        var principal = Validar(resposta.Token);

        Assert.Equal(_proprietarioId.ToString(), principal.FindFirstValue(ClaimTypes.NameIdentifier));
        Assert.Equal(Email, principal.FindFirstValue(ClaimTypes.Email));
        Assert.True(principal.IsInRole("PROPRIETARIO"));
        Assert.False(principal.IsInRole("HOSPEDE"));
    }

    [Fact]
    public async Task Login_SenhaIncorreta_Retorna401CredenciaisInvalidas()
    {
        var erro = await Assert.ThrowsAsync<ApiException>(() =>
            _service.LoginAsync(new LoginRequest { Email = Email, Senha = "senha_errada_123" }));

        Assert.Equal(401, erro.StatusCode);
        Assert.Equal("CREDENCIAIS_INVALIDAS", erro.Erro);
    }

    [Fact]
    public async Task Login_EmailInexistente_RetornaOMesmoErroDaSenhaIncorreta()
    {
        var emailInexistente = await Assert.ThrowsAsync<ApiException>(() =>
            _service.LoginAsync(new LoginRequest { Email = "ninguem@teste.local", Senha = Senha }));
        var senhaIncorreta = await Assert.ThrowsAsync<ApiException>(() =>
            _service.LoginAsync(new LoginRequest { Email = Email, Senha = "senha_errada_123" }));

        Assert.Equal(401, emailInexistente.StatusCode);
        Assert.Equal(senhaIncorreta.StatusCode, emailInexistente.StatusCode);
        Assert.Equal(senhaIncorreta.Erro, emailInexistente.Erro);
        Assert.Equal(senhaIncorreta.Message, emailInexistente.Message);
    }

    // 2. Validação do token

    [Fact]
    public void GerarToken_Expirado_EhRejeitadoPelaValidacao()
    {
        var expirado = new JwtSettings { Secret = Jwt.Secret, Issuer = Jwt.Issuer, Audience = Jwt.Audience, ExpiresInSeconds = -600 };

        var token = new TokenService(expirado).GerarToken(Proprietario());

        Assert.Throws<SecurityTokenExpiredException>(() => Validar(token));
    }

    [Fact]
    public void GerarToken_AssinadoComOutroSegredo_EhRejeitadoPelaValidacao()
    {
        var outroSegredo = new JwtSettings { Secret = "outro-segredo-que-a-api-nao-reconhece-9876543210", Issuer = Jwt.Issuer, Audience = Jwt.Audience };

        var token = new TokenService(outroSegredo).GerarToken(Proprietario());

        Assert.ThrowsAny<SecurityTokenException>(() => Validar(token));
    }

    [Fact]
    public void GerarToken_DeOutroEmissor_EhRejeitadoPelaValidacao()
    {
        var outroEmissor = new JwtSettings { Secret = Jwt.Secret, Issuer = "outra-api", Audience = Jwt.Audience };

        var token = new TokenService(outroEmissor).GerarToken(Proprietario());

        Assert.Throws<SecurityTokenInvalidIssuerException>(() => Validar(token));
    }

    public void Dispose()
    {
        _contexto.Dispose();
        _banco.Dispose();
    }
}
