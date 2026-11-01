using ReservaHospedagens.Api.Common;
using ReservaHospedagens.Api.Data;
using ReservaHospedagens.Api.Modules.GestaoHospedagens.Schemas;
using ReservaHospedagens.Api.Modules.GestaoHospedagens.Services;
using ReservaHospedagens.Api.Modules.Hospedagens.Models;
using ReservaHospedagens.Api.Modules.Reservas.Services;
using ReservaHospedagens.Api.Modules.Usuarios.Models;

namespace ReservaHospedagens.Tests;

public class GestaoHospedagensServiceTests : IDisposable
{
    private readonly BancoDeTeste _banco = new();
    private readonly AppDbContext _contexto;
    private readonly GestaoHospedagensService _service;

    private readonly int _proprietarioA;
    private readonly int _proprietarioB;
    private readonly int _hospedagemDeA;

    public GestaoHospedagensServiceTests()
    {
        _proprietarioA = _banco.CriarUsuario(PerfilUsuario.PROPRIETARIO);
        _proprietarioB = _banco.CriarUsuario(PerfilUsuario.PROPRIETARIO);
        _hospedagemDeA = _banco.CriarHospedagem(_proprietarioA);

        _contexto = _banco.NovoContexto();
        _service = new GestaoHospedagensService(
            new GestaoHospedagensRepositorySemBloqueio(_contexto),
            new ReservaDisponibilidadeProvider(new ReservaRepositorySemBloqueio(_contexto)));
    }

    [Fact]
    public async Task Criar_ComDadosValidos_PersisteERetornaAcomodacaoPublicada()
    {
        var request = new CriarAcomodacaoRequest(
            "Apartamento Copacabana",
            "Lindo apartamento perto da praia",
            "22070010",
            "Avenida Atlântica",
            "1000",
            "Apt 501",
            "Copacabana",
            "Rio de Janeiro",
            "RJ",
            4,
            350.00m,
            new List<string> { "https://exemplo.com/foto1.jpg", "https://exemplo.com/foto2.jpg" }
        );

        var resposta = await _service.CriarAsync(request, _proprietarioA);

        Assert.NotNull(resposta);
        Assert.True(resposta.Id > 0);
        Assert.Equal(_proprietarioA, resposta.ProprietarioId);
        Assert.Equal("Apartamento Copacabana", resposta.Titulo);
        Assert.Equal("PUBLICADO", resposta.Status);
        Assert.Equal(4, resposta.CapacidadeHospedes);
        Assert.Equal(350.00m, resposta.PrecoPorNoite);
        Assert.Equal(2, resposta.Fotos.Count);
        Assert.True(resposta.Fotos[0].IsCapa);

        using var leitura = _banco.NovoContexto();
        var salva = leitura.Hospedagens.Single(h => h.Id == resposta.Id);
        Assert.Equal("Rio de Janeiro", salva.Cidade);
        Assert.Equal(HospedagemModel.StatusHospedagem.PUBLICADO, salva.Status);
    }

    [Fact]
    public async Task ObterPorId_ProprietarioTitular_RetornaDetalhesDaAcomodacao()
    {
        var resposta = await _service.ObterPorIdAsync(_hospedagemDeA, _proprietarioA);

        Assert.NotNull(resposta);
        Assert.Equal(_hospedagemDeA, resposta.Id);
        Assert.Equal("Casa de teste", resposta.Titulo);
        Assert.Equal(_proprietarioA, resposta.ProprietarioId);
    }

    [Fact]
    public async Task ObterPorId_OutroProprietario_Retorna403AcessoNegado()
    {
        var erro = await Assert.ThrowsAsync<ApiException>(() =>
            _service.ObterPorIdAsync(_hospedagemDeA, _proprietarioB));

        Assert.Equal(403, erro.StatusCode);
        Assert.Equal("ACESSO_NEGADO", erro.Erro);
    }

    [Fact]
    public async Task ObterPorId_AcomodacaoInexistente_Retorna404()
    {
        var erro = await Assert.ThrowsAsync<ApiException>(() =>
            _service.ObterPorIdAsync(99999, _proprietarioA));

        Assert.Equal(404, erro.StatusCode);
        Assert.Equal("HOSPEDAGEM_NAO_ENCONTRADA", erro.Erro);
    }

    [Fact]
    public async Task ListarMinhasAcomodacoes_RetornaApenasHospedagensDoProprietarioAutenticado()
    {
        var listaA = (await _service.ListarMinhasAcomodacoesAsync(_proprietarioA)).ToList();
        var listaB = (await _service.ListarMinhasAcomodacoesAsync(_proprietarioB)).ToList();

        Assert.Single(listaA);
        Assert.Equal(_hospedagemDeA, listaA[0].Id);
        Assert.Empty(listaB);
    }

    [Fact]
    public async Task Atualizar_ProprietarioTitular_AtualizaDadosComSucesso()
    {
        var request = new AtualizarAcomodacaoRequest("Chalé na Montanha Atualizado", "Nova descrição detalhada", 6, 420m, "PAUSADO");

        var resposta = await _service.AtualizarAsync(_hospedagemDeA, request, _proprietarioA);

        Assert.Equal("Chalé na Montanha Atualizado", resposta.Titulo);
        Assert.Equal(6, resposta.CapacidadeHospedes);
        Assert.Equal(420m, resposta.PrecoPorNoite);
        Assert.Equal("PAUSADO", resposta.Status);

        using var leitura = _banco.NovoContexto();
        var atualizada = leitura.Hospedagens.Single(h => h.Id == _hospedagemDeA);
        Assert.Equal("Chalé na Montanha Atualizado", atualizada.Titulo);
        Assert.Equal(HospedagemModel.StatusHospedagem.PAUSADO, atualizada.Status);
    }

    [Fact]
    public async Task Atualizar_HospedagemDeOutroProprietario_Retorna403ESemAlteracao()
    {
        var request = new AtualizarAcomodacaoRequest("Título alterado", "Descrição", 2, 99m, "PAUSADO");

        var erro = await Assert.ThrowsAsync<ApiException>(() =>
            _service.AtualizarAsync(_hospedagemDeA, request, _proprietarioB));

        Assert.Equal(403, erro.StatusCode);
        Assert.Equal("ACESSO_NEGADO", erro.Erro);
        using var leitura = _banco.NovoContexto();
        var hospedagem = leitura.Hospedagens.Single(h => h.Id == _hospedagemDeA);
        Assert.Equal("Casa de teste", hospedagem.Titulo);
        Assert.Equal(HospedagemModel.StatusHospedagem.PUBLICADO, hospedagem.Status);
    }

    [Fact]
    public async Task Excluir_ProprietarioTitular_AplicaSoftDeleteParaStatusExcluido()
    {
        await _service.ExcluirAsync(_hospedagemDeA, _proprietarioA);

        using var leitura = _banco.NovoContexto();
        var hospedagem = leitura.Hospedagens.Single(h => h.Id == _hospedagemDeA);
        Assert.Equal(HospedagemModel.StatusHospedagem.EXCLUIDO, hospedagem.Status);
    }

    [Fact]
    public async Task Excluir_HospedagemDeOutroProprietario_Retorna403ESemExclusao()
    {
        var erro = await Assert.ThrowsAsync<ApiException>(() =>
            _service.ExcluirAsync(_hospedagemDeA, _proprietarioB));

        Assert.Equal(403, erro.StatusCode);
        Assert.Equal("ACESSO_NEGADO", erro.Erro);
        using var leitura = _banco.NovoContexto();
        Assert.Equal(HospedagemModel.StatusHospedagem.PUBLICADO, leitura.Hospedagens.Single(h => h.Id == _hospedagemDeA).Status);
    }

    [Fact]
    public async Task CriarBloqueio_PeriodoValido_PersisteBloqueioComSucesso()
    {
        var inicio = DateTime.UtcNow.Date.AddDays(10);
        var fim = DateTime.UtcNow.Date.AddDays(15);
        var request = new CriarBloqueioRequest(inicio, fim, "Reforma da piscina");

        var resposta = await _service.CriarBloqueioAsync(_hospedagemDeA, request, _proprietarioA);

        Assert.NotNull(resposta);
        Assert.True(resposta.Id > 0);
        Assert.Equal(inicio, resposta.CheckIn);
        Assert.Equal(fim, resposta.CheckOut);
        Assert.Equal("Reforma da piscina", resposta.Motivo);
    }

    [Fact]
    public async Task CriarBloqueio_DataFimAnteriorOuIgualDataInicio_Retorna400RegraDeNegocio()
    {
        var inicio = DateTime.UtcNow.Date.AddDays(10);
        var fim = DateTime.UtcNow.Date.AddDays(5);
        var request = new CriarBloqueioRequest(inicio, fim, "Datas invertidas");

        var erro = await Assert.ThrowsAsync<ApiException>(() =>
            _service.CriarBloqueioAsync(_hospedagemDeA, request, _proprietarioA));

        Assert.Equal(400, erro.StatusCode);
        Assert.Equal("REGRA_DE_NEGOCIO", erro.Erro);
    }

    [Fact]
    public async Task CriarBloqueio_HospedagemDeOutroProprietario_Retorna403AcessoNegado()
    {
        var inicio = DateTime.UtcNow.Date.AddDays(2);
        var fim = DateTime.UtcNow.Date.AddDays(5);
        var request = new CriarBloqueioRequest(inicio, fim, "Bloqueio indevido");

        var erro = await Assert.ThrowsAsync<ApiException>(() =>
            _service.CriarBloqueioAsync(_hospedagemDeA, request, _proprietarioB));

        Assert.Equal(403, erro.StatusCode);
        Assert.Equal("ACESSO_NEGADO", erro.Erro);
    }

    public void Dispose()
    {
        _contexto.Dispose();
        _banco.Dispose();
    }
}
