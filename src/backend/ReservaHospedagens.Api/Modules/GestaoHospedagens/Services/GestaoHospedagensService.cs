using ReservaHospedagens.Api.Common;
using ReservaHospedagens.Api.Common.Disponibilidade;
using ReservaHospedagens.Api.Modules.GestaoHospedagens.Repositories;
using ReservaHospedagens.Api.Modules.GestaoHospedagens.Schemas;
using ReservaHospedagens.Api.Modules.Hospedagens.Models;

namespace ReservaHospedagens.Api.Modules.GestaoHospedagens.Services;

public class GestaoHospedagensService : IGestaoHospedagensService
{
    private readonly IGestaoHospedagensRepository _repository;
    private readonly IReservaDisponibilidadeProvider _reservaProvider;

    public GestaoHospedagensService(IGestaoHospedagensRepository repository, IReservaDisponibilidadeProvider reservaProvider)
    {
        _repository = repository;
        _reservaProvider = reservaProvider;
    }

    public async Task<AcomodacaoResponse> CriarAsync(CriarAcomodacaoRequest request, int proprietarioId)
    {
        var hospedagem = new HospedagemModel
        {
            ProprietarioId = proprietarioId,
            Titulo = request.Titulo,
            Descricao = request.Descricao ?? string.Empty,
            CEP = request.CEP,
            Logradouro = request.Logradouro,
            Numero = request.Numero,
            Complemento = request.Complemento,
            Bairro = request.Bairro,
            Cidade = request.Cidade,
            Estado = request.Estado,
            CapacidadeHospedes = request.CapacidadeHospedes,
            PrecoPorNoite = request.PrecoPorNoite,
            Status = HospedagemModel.StatusHospedagem.PUBLICADO,
            CriadoEm = DateTime.UtcNow,
            AtualizadoEm = DateTime.UtcNow
        };

        if (request.FotosUrls != null && request.FotosUrls.Any())
        {
            var primeira = true;
            foreach (var url in request.FotosUrls)
            {
                hospedagem.Fotos.Add(new FotoHospedagemModel
                {
                    HospedagemId = 0,
                    Hospedagem = hospedagem,
                    Url = url,
                    IsCapa = primeira
                });
                primeira = false;
            }
        }

        await _repository.AdicionarAsync(hospedagem);
        return MapearParaResponse(hospedagem);
    }

    public async Task<AcomodacaoResponse> AtualizarAsync(int id, AtualizarAcomodacaoRequest request, int proprietarioId)
    {
        var hospedagem = await _repository.ObterPorIdAsync(id) ?? throw NaoEncontrada();

        if (hospedagem.ProprietarioId != proprietarioId)
            throw AcessoNegado("Você não tem permissão para editar esta acomodação.");

        hospedagem.Titulo = request.Titulo;
        hospedagem.Descricao = request.Descricao ?? string.Empty;
        hospedagem.CapacidadeHospedes = request.CapacidadeHospedes;
        hospedagem.PrecoPorNoite = request.PrecoPorNoite;
        hospedagem.Status = Enum.Parse<HospedagemModel.StatusHospedagem>(request.Status, true);
        hospedagem.AtualizadoEm = DateTime.UtcNow;

        await _repository.AtualizarAsync(hospedagem);
        return MapearParaResponse(hospedagem);
    }

    public async Task<AcomodacaoResponse> ObterPorIdAsync(int id, int proprietarioId)
    {
        var hospedagem = await _repository.ObterPorIdAsync(id) ?? throw NaoEncontrada();

        if (hospedagem.ProprietarioId != proprietarioId)
            throw AcessoNegado("Você não tem permissão para visualizar os detalhes desta acomodação.");

        return MapearParaResponse(hospedagem);
    }

    public async Task<IEnumerable<AcomodacaoResponse>> ListarMinhasAcomodacoesAsync(int proprietarioId)
    {
        var hospedagens = await _repository.ListarPorProprietarioAsync(proprietarioId);
        return hospedagens.Select(MapearParaResponse);
    }

    public async Task ExcluirAsync(int id, int proprietarioId)
    {
        await using var transacao = await _repository.IniciarTransacaoAsync();
        await _repository.BloquearLinhaAsync(id);

        var hospedagem = await _repository.ObterPorIdAsync(id) ?? throw NaoEncontrada();

        if (hospedagem.ProprietarioId != proprietarioId)
            throw AcessoNegado("Você não tem permissão para excluir esta acomodação.");

        // Reserva CONFIRMADA ativa = check-out depois de hoje (futura ou em andamento).
        var hoje = DateTime.UtcNow.Date;
        if (await _reservaProvider.ExisteReservaConflitanteAsync(id, hoje, DateTime.MaxValue.Date))
            throw new ApiException(
                StatusCodes.Status409Conflict,
                "HOSPEDAGEM_POSSUI_RESERVAS_ATIVAS",
                "A acomodação possui reservas confirmadas ativas e não pode ser excluída.");

        hospedagem.Status = HospedagemModel.StatusHospedagem.EXCLUIDO;
        hospedagem.AtualizadoEm = DateTime.UtcNow;
        await _repository.AtualizarAsync(hospedagem);
        await transacao.CommitAsync();
    }

    public async Task<BloqueioResponse> CriarBloqueioAsync(int acomodacaoId, CriarBloqueioRequest request, int proprietarioId)
    {
        // Bloqueio em dias inteiros e semiaberto, como a reserva: [checkIn, checkOut), com o dia de checkOut livre.
        var inicio = request.CheckIn.Date;
        var fim = request.CheckOut.Date;

        if (fim <= inicio)
            throw new ApiException(StatusCodes.Status400BadRequest, "REGRA_DE_NEGOCIO", "A data de término deve ser posterior à data de início.");

        await using var transacao = await _repository.IniciarTransacaoAsync();
        await _repository.BloquearLinhaAsync(acomodacaoId);

        var hospedagem = await _repository.ObterPorIdAsync(acomodacaoId) ?? throw NaoEncontrada();

        if (hospedagem.ProprietarioId != proprietarioId)
            throw AcessoNegado("Você não tem permissão para gerenciar bloqueios desta acomodação.");

        if (await _reservaProvider.ExisteReservaConflitanteAsync(acomodacaoId, inicio, fim))
            throw new ApiException(
                StatusCodes.Status409Conflict,
                "BLOQUEIO_CONFLITO",
                "Existe reserva confirmada no período informado.",
                new { hospedagemId = acomodacaoId, checkIn = DateOnly.FromDateTime(inicio), checkOut = DateOnly.FromDateTime(fim) });

        var bloqueio = new BloqueioDisponibilidadeModel
        {
            HospedagemId = acomodacaoId,
            DataInicio = inicio,
            DataFim = fim,
            Motivo = request.Motivo
        };

        await _repository.AdicionarBloqueioAsync(bloqueio);
        await transacao.CommitAsync();

        return new BloqueioResponse(bloqueio.Id, bloqueio.DataInicio, bloqueio.DataFim, bloqueio.Motivo);
    }

    private static ApiException NaoEncontrada() =>
        new(StatusCodes.Status404NotFound, "HOSPEDAGEM_NAO_ENCONTRADA", "Acomodação não encontrada.");

    private static ApiException AcessoNegado(string mensagem) =>
        new(StatusCodes.Status403Forbidden, "ACESSO_NEGADO", mensagem);

    private static AcomodacaoResponse MapearParaResponse(HospedagemModel h)
    {
        return new AcomodacaoResponse(
            h.Id,
            h.ProprietarioId,
            h.Titulo,
            h.Descricao,
            h.CEP,
            h.Logradouro,
            h.Numero,
            h.Complemento,
            h.Bairro,
            h.Cidade,
            h.Estado,
            h.CapacidadeHospedes,
            h.PrecoPorNoite,
            h.Status.ToString(),
            h.FotoCapa,
            h.Fotos?.Select(f => new FotoResponse(f.Id, f.Url, f.IsCapa)).ToList() ?? new List<FotoResponse>(),
            h.CriadoEm,
            h.AtualizadoEm
        );
    }
}