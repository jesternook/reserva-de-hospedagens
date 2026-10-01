using ReservaHospedagens.Api.Common;
using ReservaHospedagens.Api.Data;
using ReservaHospedagens.Api.Modules.Hospedagens.Repositories;
using ReservaHospedagens.Api.Modules.Hospedagens.Services;
using ReservaHospedagens.Api.Modules.Reservas.Models;
using ReservaHospedagens.Api.Modules.Reservas.Schemas;
using ReservaHospedagens.Api.Modules.Reservas.Services;
using ReservaHospedagens.Api.Modules.Usuarios.Models;

namespace ReservaHospedagens.Tests;

public class ReservaServiceTests : IDisposable
{
    private readonly BancoDeTeste _banco = new();
    private readonly AppDbContext _contexto;
    private readonly ReservaService _service;

    private readonly int _proprietarioId;
    private readonly int _hospedeId;
    private readonly int _hospedagemId;

    // Datas sempre futuras, para não esbarrar na regra de check-in no passado.
    private static readonly DateOnly Dia = DateOnly.FromDateTime(DateTime.UtcNow).AddDays(30);

    public ReservaServiceTests()
    {
        _proprietarioId = _banco.CriarUsuario(PerfilUsuario.PROPRIETARIO);
        _hospedeId = _banco.CriarUsuario(PerfilUsuario.HOSPEDE);
        _hospedagemId = _banco.CriarHospedagem(_proprietarioId, capacidade: 4, precoPorNoite: 250m);

        // Mesma composição do Program.cs: Reservas consulta a disponibilidade, que consulta as reservas pelo provider.
        _contexto = _banco.NovoContexto();
        var reservaRepository = new ReservaRepositorySemBloqueio(_contexto);
        var disponibilidade = new HospedagemDisponibilidadeService(
            new HospedagemDisponibilidadeRepository(_contexto),
            new ReservaDisponibilidadeProvider(reservaRepository));
        _service = new ReservaService(reservaRepository, disponibilidade);
    }

    private CriarReservaRequest Pedido(DateOnly checkIn, DateOnly checkOut, int hospedes = 2) =>
        new(_hospedagemId, checkIn, checkOut, hospedes);

    // 1. Conflito de período

    [Fact]
    public async Task Criar_PeriodoSobrepostoAReservaConfirmada_Retorna409Conflito()
    {
        _banco.CriarReserva(_hospedagemId, _hospedeId, Dia, Dia.AddDays(3), StatusReserva.CONFIRMADA);

        var erro = await Assert.ThrowsAsync<ApiException>(() =>
            _service.CriarAsync(Pedido(Dia.AddDays(1), Dia.AddDays(4)), _hospedeId));

        Assert.Equal(409, erro.StatusCode);
        Assert.Equal("RESERVA_CONFLITO", erro.Erro);
    }

    [Fact]
    public async Task Criar_PeriodoQueContemReservaConfirmada_Retorna409Conflito()
    {
        _banco.CriarReserva(_hospedagemId, _hospedeId, Dia.AddDays(1), Dia.AddDays(2), StatusReserva.CONFIRMADA);

        var erro = await Assert.ThrowsAsync<ApiException>(() =>
            _service.CriarAsync(Pedido(Dia, Dia.AddDays(5)), _hospedeId));

        Assert.Equal(409, erro.StatusCode);
    }

    [Fact]
    public async Task Criar_CheckInNoDiaDoCheckOutExistente_EhAceito()
    {
        _banco.CriarReserva(_hospedagemId, _hospedeId, Dia, Dia.AddDays(3), StatusReserva.CONFIRMADA);

        var reserva = await _service.CriarAsync(Pedido(Dia.AddDays(3), Dia.AddDays(5)), _hospedeId);

        Assert.Equal("CONFIRMADA", reserva.Status);
    }

    [Fact]
    public async Task Criar_CheckOutNoDiaDoCheckInExistente_EhAceito()
    {
        _banco.CriarReserva(_hospedagemId, _hospedeId, Dia.AddDays(3), Dia.AddDays(5), StatusReserva.CONFIRMADA);

        var reserva = await _service.CriarAsync(Pedido(Dia, Dia.AddDays(3)), _hospedeId);

        Assert.Equal("CONFIRMADA", reserva.Status);
    }

    [Fact]
    public async Task Criar_PeriodoDeReservaCancelada_EhAceito()
    {
        _banco.CriarReserva(_hospedagemId, _hospedeId, Dia, Dia.AddDays(3), StatusReserva.CANCELADA);

        var reserva = await _service.CriarAsync(Pedido(Dia, Dia.AddDays(3)), _hospedeId);

        Assert.Equal("CONFIRMADA", reserva.Status);
    }

    // 3. Reserva alheia

    [Fact]
    public async Task ObterPorId_UsuarioQueNaoEhHospedeNemProprietario_Retorna403()
    {
        var terceiroId = _banco.CriarUsuario(PerfilUsuario.HOSPEDE);
        var reservaId = _banco.CriarReserva(_hospedagemId, _hospedeId, Dia, Dia.AddDays(2), StatusReserva.CONFIRMADA);

        var erro = await Assert.ThrowsAsync<ApiException>(() => _service.ObterPorIdAsync(reservaId, terceiroId));

        Assert.Equal(403, erro.StatusCode);
        Assert.Equal("ACESSO_NEGADO", erro.Erro);
    }

    [Fact]
    public async Task Cancelar_UsuarioQueNaoEhHospedeNemProprietario_Retorna403EMantemStatus()
    {
        var terceiroId = _banco.CriarUsuario(PerfilUsuario.HOSPEDE);
        var reservaId = _banco.CriarReserva(_hospedagemId, _hospedeId, Dia, Dia.AddDays(2), StatusReserva.CONFIRMADA);

        var erro = await Assert.ThrowsAsync<ApiException>(() => _service.CancelarAsync(reservaId, terceiroId));

        Assert.Equal(403, erro.StatusCode);
        using var leitura = _banco.NovoContexto();
        Assert.Equal(StatusReserva.CONFIRMADA, leitura.Reservas.Single(r => r.Id == reservaId).Status);
    }

    // 4. Valor total

    [Fact]
    public async Task Criar_ValorTotalEhNoitesVezesDiaria()
    {
        var reserva = await _service.CriarAsync(Pedido(Dia, Dia.AddDays(3)), _hospedeId);

        Assert.Equal(750m, reserva.ValorTotal);
        using var leitura = _banco.NovoContexto();
        Assert.Equal(750m, leitura.Reservas.Single(r => r.Id == reserva.Id).ValorTotal);
    }

    // 5. Capacidade e datas inválidas

    [Fact]
    public async Task Criar_HospedesAcimaDaCapacidade_Retorna400()
    {
        var erro = await Assert.ThrowsAsync<ApiException>(() =>
            _service.CriarAsync(Pedido(Dia, Dia.AddDays(2), hospedes: 5), _hospedeId));

        Assert.Equal(400, erro.StatusCode);
        Assert.Equal("REGRA_DE_NEGOCIO", erro.Erro);
    }

    [Theory]
    [InlineData(0)]
    [InlineData(-1)]
    public async Task Criar_CheckOutNaoPosteriorAoCheckIn_Retorna400(int diasAposCheckIn)
    {
        var erro = await Assert.ThrowsAsync<ApiException>(() =>
            _service.CriarAsync(Pedido(Dia, Dia.AddDays(diasAposCheckIn)), _hospedeId));

        Assert.Equal(400, erro.StatusCode);
        Assert.Equal("REGRA_DE_NEGOCIO", erro.Erro);
    }

    [Fact]
    public async Task Criar_CheckInNoPassado_Retorna400()
    {
        var ontem = DateOnly.FromDateTime(DateTime.UtcNow).AddDays(-1);

        var erro = await Assert.ThrowsAsync<ApiException>(() =>
            _service.CriarAsync(Pedido(ontem, ontem.AddDays(2)), _hospedeId));

        Assert.Equal(400, erro.StatusCode);
    }

    // 6. Cancelamento de reserva concluída

    [Fact]
    public async Task Cancelar_ReservaConcluida_Retorna409()
    {
        var reservaId = _banco.CriarReserva(_hospedagemId, _hospedeId, Dia, Dia.AddDays(2), StatusReserva.CONCLUIDA);

        var erro = await Assert.ThrowsAsync<ApiException>(() => _service.CancelarAsync(reservaId, _hospedeId));

        Assert.Equal(409, erro.StatusCode);
        Assert.Equal("RESERVA_CONCLUIDA", erro.Erro);
    }

    public void Dispose()
    {
        _contexto.Dispose();
        _banco.Dispose();
    }
}
