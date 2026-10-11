using ReservaHospedagens.Api.Common;
using ReservaHospedagens.Api.Data;
using ReservaHospedagens.Api.Modules.Hospedagens.Models;
using ReservaHospedagens.Api.Modules.Reservas.Models;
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

    private UsuarioModel Salvo(int id)
    {
        using var leitura = _banco.NovoContexto();
        return leitura.Usuarios.Single(u => u.Id == id);
    }

    // 1. Cadastro

    [Fact]
    public async Task Registrar_DadosValidos_PersisteApenasOHashBcryptDaSenha()
    {
        var usuario = await _service.RegistrarAsync(Pedido());

        Assert.Equal("Ana Souza", usuario.Nome);
        Assert.Equal("HOSPEDE", usuario.Perfil);

        var salvo = Salvo(usuario.Id);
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
        Assert.Equal(PerfilUsuario.PROPRIETARIO, Salvo(usuario.Id).Perfil);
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

    // 2. Consulta

    [Fact]
    public async Task ObterPorId_ProprioUsuario_RetornaDadosSemSenha()
    {
        var id = _banco.CriarUsuario(PerfilUsuario.HOSPEDE, "ana.souza@teste.local");

        var usuario = await _service.ObterPorIdAsync(id, usuarioLogadoId: id);

        Assert.Equal(id, usuario.Id);
        Assert.Equal("Usuário HOSPEDE", usuario.Nome);
        Assert.Equal("ana.souza@teste.local", usuario.Email);
        Assert.Equal("HOSPEDE", usuario.Perfil);
    }

    [Fact]
    public async Task ObterPorId_OutroUsuario_Retorna403()
    {
        var ana = _banco.CriarUsuario(PerfilUsuario.HOSPEDE);
        var bruno = _banco.CriarUsuario(PerfilUsuario.HOSPEDE);

        var erro = await Assert.ThrowsAsync<ApiException>(() => _service.ObterPorIdAsync(ana, usuarioLogadoId: bruno));

        Assert.Equal(403, erro.StatusCode);
        Assert.Equal("ACESSO_NEGADO", erro.Erro);
    }

    // Id inexistente mas igual ao do token: a posse passa e a leitura não encontra a conta.
    [Fact]
    public async Task ObterPorId_UsuarioInexistente_Retorna404()
    {
        var erro = await Assert.ThrowsAsync<ApiException>(() => _service.ObterPorIdAsync(999, usuarioLogadoId: 999));

        Assert.Equal(404, erro.StatusCode);
        Assert.Equal("USUARIO_NAO_ENCONTRADO", erro.Erro);
    }

    // 3. Atualização

    [Fact]
    public async Task Atualizar_ProprioUsuario_PersisteNomeEEmailMantendoPerfilESenha()
    {
        var id = _banco.CriarUsuario(PerfilUsuario.PROPRIETARIO, "ana.souza@teste.local", Senha);
        var hashOriginal = Salvo(id).SenhaHash;

        var usuario = await _service.AtualizarAsync(id, new AtualizarUsuarioRequest { Nome = "Ana Lima", Email = "ana.lima@teste.local" }, usuarioLogadoId: id);

        Assert.Equal("Ana Lima", usuario.Nome);
        Assert.Equal("ana.lima@teste.local", usuario.Email);
        Assert.Equal("PROPRIETARIO", usuario.Perfil);
        var salvo = Salvo(id);
        Assert.Equal("Ana Lima", salvo.Nome);
        Assert.Equal("ana.lima@teste.local", salvo.Email);
        Assert.Equal(hashOriginal, salvo.SenhaHash);
    }

    [Fact]
    public async Task Atualizar_MantendoOProprioEmail_NaoAcusaDuplicidade()
    {
        var id = _banco.CriarUsuario(PerfilUsuario.HOSPEDE, "ana.souza@teste.local");

        var usuario = await _service.AtualizarAsync(id, new AtualizarUsuarioRequest { Nome = "Ana Lima", Email = "ana.souza@teste.local" }, usuarioLogadoId: id);

        Assert.Equal("Ana Lima", usuario.Nome);
        Assert.Equal("ana.souza@teste.local", usuario.Email);
    }

    [Fact]
    public async Task Atualizar_EmailDeOutroUsuario_Retorna409SemAlterar()
    {
        var ana = _banco.CriarUsuario(PerfilUsuario.HOSPEDE, "ana.souza@teste.local");
        _banco.CriarUsuario(PerfilUsuario.HOSPEDE, "bruno.lima@teste.local");

        var erro = await Assert.ThrowsAsync<ApiException>(() =>
            _service.AtualizarAsync(ana, new AtualizarUsuarioRequest { Nome = "Ana", Email = "bruno.lima@teste.local" }, usuarioLogadoId: ana));

        Assert.Equal(409, erro.StatusCode);
        Assert.Equal("EMAIL_JA_CADASTRADO", erro.Erro);
        Assert.Equal("ana.souza@teste.local", Salvo(ana).Email);
    }

    [Fact]
    public async Task Atualizar_OutroUsuario_Retorna403SemAlterar()
    {
        var ana = _banco.CriarUsuario(PerfilUsuario.HOSPEDE, "ana.souza@teste.local");
        var bruno = _banco.CriarUsuario(PerfilUsuario.HOSPEDE);

        var erro = await Assert.ThrowsAsync<ApiException>(() =>
            _service.AtualizarAsync(ana, new AtualizarUsuarioRequest { Nome = "Invasor", Email = "invasor@teste.local" }, usuarioLogadoId: bruno));

        Assert.Equal(403, erro.StatusCode);
        Assert.Equal("ACESSO_NEGADO", erro.Erro);
        Assert.Equal("ana.souza@teste.local", Salvo(ana).Email);
    }

    // 4. Troca de senha

    [Fact]
    public async Task AlterarSenha_SenhaAtualCorreta_PersisteNovoHashBcrypt()
    {
        var id = _banco.CriarUsuario(PerfilUsuario.HOSPEDE, senha: Senha);
        var hashOriginal = Salvo(id).SenhaHash;

        await _service.AlterarSenhaAsync(id, new AlterarSenhaRequest { SenhaAtual = Senha, NovaSenha = "nova_senha_456" }, usuarioLogadoId: id);

        var salvo = Salvo(id);
        Assert.NotEqual(hashOriginal, salvo.SenhaHash);
        Assert.StartsWith("$2", salvo.SenhaHash);
        Assert.True(BCrypt.Net.BCrypt.Verify("nova_senha_456", salvo.SenhaHash));
        Assert.False(BCrypt.Net.BCrypt.Verify(Senha, salvo.SenhaHash));
    }

    [Fact]
    public async Task AlterarSenha_SenhaAtualIncorreta_Retorna400SemAlterar()
    {
        var id = _banco.CriarUsuario(PerfilUsuario.HOSPEDE, senha: Senha);
        var hashOriginal = Salvo(id).SenhaHash;

        var erro = await Assert.ThrowsAsync<ApiException>(() =>
            _service.AlterarSenhaAsync(id, new AlterarSenhaRequest { SenhaAtual = "senha_errada", NovaSenha = "nova_senha_456" }, usuarioLogadoId: id));

        Assert.Equal(400, erro.StatusCode);
        Assert.Equal("SENHA_ATUAL_INCORRETA", erro.Erro);
        Assert.Equal(hashOriginal, Salvo(id).SenhaHash);
    }

    // 5. Exclusão lógica

    [Fact]
    public async Task Excluir_ProprioUsuario_MarcaExclusaoAnonimizaEImpedeLeituraELogin()
    {
        var id = _banco.CriarUsuario(PerfilUsuario.HOSPEDE, "ana.souza@teste.local", Senha);

        await _service.ExcluirAsync(id, usuarioLogadoId: id);

        var salvo = Salvo(id);
        Assert.NotNull(salvo.ExcluidoEm);
        Assert.Equal("Usuário removido", salvo.Nome);
        Assert.DoesNotContain("ana.souza", salvo.Email);

        var repositorio = new UsuarioRepository(_banco.NovoContexto());
        Assert.Null(await repositorio.ObterPorIdAsync(id));
        Assert.Null(await repositorio.ObterPorEmailAsync("ana.souza@teste.local"));
        Assert.Null(await repositorio.ObterPorEmailAsync(salvo.Email));
    }

    // O e-mail de uma conta excluída fica livre para um novo cadastro.
    [Fact]
    public async Task Excluir_DepoisPermiteNovoCadastroComOMesmoEmail()
    {
        var id = _banco.CriarUsuario(PerfilUsuario.HOSPEDE, "ana.souza@teste.local");
        await _service.ExcluirAsync(id, usuarioLogadoId: id);

        var novo = await _service.RegistrarAsync(Pedido("ana.souza@teste.local"));

        Assert.NotEqual(id, novo.Id);
        Assert.Equal("ana.souza@teste.local", Salvo(novo.Id).Email);
    }

    [Fact]
    public async Task Excluir_OutroUsuario_Retorna403SemExcluir()
    {
        var ana = _banco.CriarUsuario(PerfilUsuario.HOSPEDE);
        var bruno = _banco.CriarUsuario(PerfilUsuario.HOSPEDE);

        var erro = await Assert.ThrowsAsync<ApiException>(() => _service.ExcluirAsync(ana, usuarioLogadoId: bruno));

        Assert.Equal(403, erro.StatusCode);
        Assert.Equal("ACESSO_NEGADO", erro.Erro);
        Assert.Null(Salvo(ana).ExcluidoEm);
    }

    [Fact]
    public async Task Excluir_HospedeComReservaConfirmadaFutura_Retorna409()
    {
        var proprietario = _banco.CriarUsuario(PerfilUsuario.PROPRIETARIO);
        var hospedagem = _banco.CriarHospedagem(proprietario);
        var hospede = _banco.CriarUsuario(PerfilUsuario.HOSPEDE);
        var hoje = DateOnly.FromDateTime(DateTime.UtcNow);
        _banco.CriarReserva(hospedagem, hospede, hoje.AddDays(10), hoje.AddDays(13), StatusReserva.CONFIRMADA);

        var erro = await Assert.ThrowsAsync<ApiException>(() => _service.ExcluirAsync(hospede, usuarioLogadoId: hospede));

        Assert.Equal(409, erro.StatusCode);
        Assert.Equal("USUARIO_POSSUI_RESERVAS_ATIVAS", erro.Erro);
        Assert.Null(Salvo(hospede).ExcluidoEm);
    }

    // Reservas canceladas e reservas confirmadas já encerradas não impedem a exclusão; o histórico permanece.
    [Fact]
    public async Task Excluir_HospedeSoComReservasCanceladasOuEncerradas_ExcluiEMantemHistorico()
    {
        var proprietario = _banco.CriarUsuario(PerfilUsuario.PROPRIETARIO);
        var hospedagem = _banco.CriarHospedagem(proprietario);
        var hospede = _banco.CriarUsuario(PerfilUsuario.HOSPEDE);
        var hoje = DateOnly.FromDateTime(DateTime.UtcNow);
        _banco.CriarReserva(hospedagem, hospede, hoje.AddDays(10), hoje.AddDays(13), StatusReserva.CANCELADA);
        _banco.CriarReserva(hospedagem, hospede, hoje.AddDays(-10), hoje.AddDays(-7), StatusReserva.CONFIRMADA);
        _banco.CriarReserva(hospedagem, hospede, hoje.AddDays(-30), hoje.AddDays(-27), StatusReserva.CONCLUIDA);

        await _service.ExcluirAsync(hospede, usuarioLogadoId: hospede);

        Assert.NotNull(Salvo(hospede).ExcluidoEm);
        using var leitura = _banco.NovoContexto();
        Assert.Equal(3, leitura.Reservas.Count(r => r.HospedeId == hospede));
    }

    [Fact]
    public async Task Excluir_ProprietarioComHospedagemPublicadaOuPausada_Retorna409()
    {
        var proprietario = _banco.CriarUsuario(PerfilUsuario.PROPRIETARIO);
        _banco.CriarHospedagem(proprietario, status: HospedagemModel.StatusHospedagem.PAUSADO);

        var erro = await Assert.ThrowsAsync<ApiException>(() => _service.ExcluirAsync(proprietario, usuarioLogadoId: proprietario));

        Assert.Equal(409, erro.StatusCode);
        Assert.Equal("USUARIO_POSSUI_HOSPEDAGENS_ATIVAS", erro.Erro);
        Assert.Null(Salvo(proprietario).ExcluidoEm);
    }

    [Fact]
    public async Task Excluir_ProprietarioSoComHospedagensExcluidas_Exclui()
    {
        var proprietario = _banco.CriarUsuario(PerfilUsuario.PROPRIETARIO);
        _banco.CriarHospedagem(proprietario, status: HospedagemModel.StatusHospedagem.EXCLUIDO);

        await _service.ExcluirAsync(proprietario, usuarioLogadoId: proprietario);

        Assert.NotNull(Salvo(proprietario).ExcluidoEm);
    }

    public void Dispose()
    {
        _contexto.Dispose();
        _banco.Dispose();
    }

    private sealed class UsuarioRepositorySemChecagemDeEmail(AppDbContext contexto) : IUsuarioRepository
    {
        private readonly UsuarioRepository _real = new(contexto);

        public Task<UsuarioModel?> ObterPorIdAsync(int id) => _real.ObterPorIdAsync(id);
        public Task<UsuarioModel?> ObterPorEmailAsync(string email) => _real.ObterPorEmailAsync(email);
        public Task<bool> EmailExisteAsync(string email, int? ignorarUsuarioId = null) => Task.FromResult(false);
        public Task<UsuarioModel> AdicionarAsync(UsuarioModel usuario) => _real.AdicionarAsync(usuario);
        public Task AtualizarAsync(UsuarioModel usuario) => _real.AtualizarAsync(usuario);
        public Task<bool> PossuiReservaConfirmadaAtivaAsync(int usuarioId, DateTime hoje) => _real.PossuiReservaConfirmadaAtivaAsync(usuarioId, hoje);
        public Task<bool> PossuiHospedagemNaoExcluidaAsync(int usuarioId) => _real.PossuiHospedagemNaoExcluidaAsync(usuarioId);
    }
}
