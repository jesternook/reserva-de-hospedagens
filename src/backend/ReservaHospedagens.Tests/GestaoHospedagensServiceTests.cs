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

    // 2. Dono da hospedagem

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
    public async Task Excluir_HospedagemDeOutroProprietario_Retorna403ESemExclusao()
    {
        var erro = await Assert.ThrowsAsync<ApiException>(() =>
            _service.ExcluirAsync(_hospedagemDeA, _proprietarioB));

        Assert.Equal(403, erro.StatusCode);
        Assert.Equal("ACESSO_NEGADO", erro.Erro);
        using var leitura = _banco.NovoContexto();
        Assert.Equal(HospedagemModel.StatusHospedagem.PUBLICADO, leitura.Hospedagens.Single(h => h.Id == _hospedagemDeA).Status);
    }

    public void Dispose()
    {
        _contexto.Dispose();
        _banco.Dispose();
    }
}
