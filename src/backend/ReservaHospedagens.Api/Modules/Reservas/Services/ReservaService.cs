using ReservaHospedagens.Api.Common;
using ReservaHospedagens.Api.Modules.Hospedagens.Models;
using ReservaHospedagens.Api.Modules.Hospedagens.Services;
using ReservaHospedagens.Api.Modules.Reservas.Models;
using ReservaHospedagens.Api.Modules.Reservas.Repositories;
using ReservaHospedagens.Api.Modules.Reservas.Schemas;

namespace ReservaHospedagens.Api.Modules.Reservas.Services;

public class ReservaService : IReservaService
{
    private readonly IReservaRepository _repository;
    private readonly IHospedagemDisponibilidadeService _disponibilidade;

    public ReservaService(IReservaRepository repository, IHospedagemDisponibilidadeService disponibilidade)
    {
        _repository = repository;
        _disponibilidade = disponibilidade;
    }

    public async Task<ReservaResponse> CriarAsync(CriarReservaRequest request, int hospedeId)
    {
        var checkIn = request.CheckIn!.Value;
        var checkOut = request.CheckOut!.Value;
        var hoje = DateOnly.FromDateTime(DateTime.UtcNow);

        if (checkOut <= checkIn)
            throw RegraDeNegocio("A data de check-out deve ser posterior à data de check-in.");

        if (checkIn < hoje)
            throw RegraDeNegocio("A data de check-in não pode estar no passado.");

        // Checagem de conflito e gravação na mesma transação. O bloqueio de linha na hospedagem serializa
        // criações concorrentes para ela: a segunda só consulta as reservas depois que a primeira confirmou.
        await using var transacao = await _repository.IniciarTransacaoAsync();

        var hospedagem = await _repository.ObterHospedagemComBloqueioDeLinhaAsync(request.HospedagemId);

        // Hospedagem pausada ou excluída não aparece para o público; para quem reserva, equivale a inexistente.
        if (hospedagem == null || hospedagem.Status != HospedagemModel.StatusHospedagem.PUBLICADO)
            throw new ApiException(StatusCodes.Status404NotFound, "HOSPEDAGEM_NAO_ENCONTRADA", "Hospedagem não encontrada ou não disponível para reserva.");

        if (hospedagem.ProprietarioId == hospedeId)
            throw RegraDeNegocio("O proprietário não pode reservar a própria hospedagem.");

        if (request.QuantidadeHospedes > hospedagem.CapacidadeHospedes)
            throw RegraDeNegocio($"A hospedagem comporta no máximo {hospedagem.CapacidadeHospedes} hóspede(s).");

        var inicio = checkIn.ToDateTime(TimeOnly.MinValue);
        var fim = checkOut.ToDateTime(TimeOnly.MinValue);

        // Conflita com reserva CONFIRMADA ou bloqueio do proprietário que cruze [checkIn, checkOut).
        if (await _disponibilidade.ExisteConflitosAsync(hospedagem.Id, inicio, fim))
            throw new ApiException(
                StatusCodes.Status409Conflict,
                "RESERVA_CONFLITO",
                "A hospedagem não está disponível no período solicitado.",
                new { hospedagemId = hospedagem.Id, checkIn, checkOut });

        var noites = checkOut.DayNumber - checkIn.DayNumber;

        var reserva = new ReservaModel
        {
            HospedagemId = hospedagem.Id,
            HospedeId = hospedeId,
            CheckIn = inicio,
            CheckOut = fim,
            QuantidadeHospedes = request.QuantidadeHospedes,
            ValorTotal = noites * hospedagem.PrecoPorNoite,
            Status = StatusReserva.CONFIRMADA,
            CriadoEm = DateTime.UtcNow,
        };

        await _repository.AdicionarAsync(reserva);
        await transacao.CommitAsync();
        return MapearParaResponse(reserva);
    }

    public async Task<IEnumerable<ReservaResponse>> ListarAsync(int usuarioId, StatusReserva? status)
    {
        var reservas = await _repository.ListarDoUsuarioAsync(usuarioId, status);
        return reservas.Select(MapearParaResponse);
    }

    public async Task<ReservaResponse> ObterPorIdAsync(int id, int usuarioId)
    {
        var reserva = await ObterComPosseAsync(id, usuarioId);
        return MapearParaResponse(reserva);
    }

    public async Task<ReservaResponse> CancelarAsync(int id, int usuarioId)
    {
        var reserva = await ObterComPosseAsync(id, usuarioId);

        if (reserva.Status == StatusReserva.CONCLUIDA)
            throw new ApiException(StatusCodes.Status409Conflict, "RESERVA_CONCLUIDA", "Reserva já concluída não pode ser cancelada.");

        // Cancelar uma reserva já cancelada é idempotente: devolve o mesmo estado sem nova escrita.
        if (reserva.Status == StatusReserva.CONFIRMADA)
        {
            reserva.Status = StatusReserva.CANCELADA;
            await _repository.AtualizarAsync(reserva);
        }

        return MapearParaResponse(reserva);
    }

    // Só o hóspede da reserva e o proprietário da hospedagem reservada podem consultá-la ou cancelá-la.
    private async Task<ReservaModel> ObterComPosseAsync(int id, int usuarioId)
    {
        var reserva = await _repository.ObterPorIdAsync(id)
            ?? throw new ApiException(StatusCodes.Status404NotFound, "RESERVA_NAO_ENCONTRADA", "Reserva não encontrada.");

        var ehHospede = reserva.HospedeId == usuarioId;
        var ehProprietario = reserva.Hospedagem?.ProprietarioId == usuarioId;

        if (!ehHospede && !ehProprietario)
            throw new ApiException(StatusCodes.Status403Forbidden, "ACESSO_NEGADO", "Usuário não possui permissão para acessar esta reserva.");

        return reserva;
    }

    private static ApiException RegraDeNegocio(string mensagem) =>
        new(StatusCodes.Status400BadRequest, "REGRA_DE_NEGOCIO", mensagem);

    private static ReservaResponse MapearParaResponse(ReservaModel r) => new(
        r.Id,
        r.HospedagemId,
        r.HospedeId,
        DateOnly.FromDateTime(r.CheckIn),
        DateOnly.FromDateTime(r.CheckOut),
        r.QuantidadeHospedes,
        r.ValorTotal,
        r.Status.ToString(),
        r.CriadoEm
    );
}
