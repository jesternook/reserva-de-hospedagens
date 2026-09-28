using ReservaHospedagens.Api.Modules.GestaoHospedagens.Repositories;
using ReservaHospedagens.Api.Modules.GestaoHospedagens.Schemas;
using ReservaHospedagens.Api.Modules.Hospedagens.Models;

namespace ReservaHospedagens.Api.Modules.GestaoHospedagens.Services;

public class GestaoHospedagensService : IGestaoHospedagensService
{
    private readonly IGestaoHospedagensRepository _repository;

    public GestaoHospedagensService(IGestaoHospedagensRepository repository)
    {
        _repository = repository;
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
        var hospedagem = await _repository.ObterPorIdAsync(id);

        if (hospedagem == null)
            throw new KeyNotFoundException("Acomodação não encontrada.");

        if (hospedagem.ProprietarioId != proprietarioId)
            throw new UnauthorizedAccessException("Você não tem permissão para editar esta acomodação.");

        hospedagem.Titulo = request.Titulo;
        hospedagem.Descricao = request.Descricao ?? string.Empty;
        hospedagem.CapacidadeHospedes = request.CapacidadeHospedes;
        hospedagem.PrecoPorNoite = request.PrecoPorNoite;
        hospedagem.Status = Enum.Parse<HospedagemModel.StatusHospedagem>(request.Status, true);
        hospedagem.AtualizadoEm = DateTime.UtcNow;

        await _repository.AtualizarAsync(hospedagem);
        return MapearParaResponse(hospedagem);
    }

    public async Task<AcomodacaoResponse> ObterPorIdAsync(int id)
    {
        var hospedagem = await _repository.ObterPorIdAsync(id);

        if (hospedagem == null)
            throw new KeyNotFoundException("Acomodação não encontrada.");

        return MapearParaResponse(hospedagem);
    }

    public async Task<IEnumerable<AcomodacaoResponse>> ListarMinhasAcomodacoesAsync(int proprietarioId)
    {
        var hospedagens = await _repository.ListarPorProprietarioAsync(proprietarioId);
        return hospedagens.Select(MapearParaResponse);
    }

    public async Task ExcluirAsync(int id, int proprietarioId)
    {
        var hospedagem = await _repository.ObterPorIdAsync(id);

        if (hospedagem == null)
            throw new KeyNotFoundException("Acomodação não encontrada.");

        if (hospedagem.ProprietarioId != proprietarioId)
            throw new UnauthorizedAccessException("Você não tem permissão para excluir esta acomodação.");

        hospedagem.Status = HospedagemModel.StatusHospedagem.EXCLUIDO;
        hospedagem.AtualizadoEm = DateTime.UtcNow;
        await _repository.AtualizarAsync(hospedagem);
    }

    public async Task<BloqueioResponse> CriarBloqueioAsync(int acomodacaoId, CriarBloqueioRequest request, int proprietarioId)
    {
        var hospedagem = await _repository.ObterPorIdAsync(acomodacaoId);

        if (hospedagem == null)
            throw new KeyNotFoundException("Acomodação não encontrada.");

        if (hospedagem.ProprietarioId != proprietarioId)
            throw new UnauthorizedAccessException("Você não tem permissão para gerenciar bloqueios desta acomodação.");

        if (request.CheckOut < request.CheckIn)
            throw new InvalidOperationException("A data de término não pode ser anterior à data de início.");

        var bloqueio = new BloqueioDisponibilidadeModel
        {
            HospedagemId = acomodacaoId,
            DataInicio = request.CheckIn,
            DataFim = request.CheckOut,
            Motivo = request.Motivo
        };

        await _repository.AdicionarBloqueioAsync(bloqueio);

        return new BloqueioResponse(bloqueio.Id, bloqueio.DataInicio, bloqueio.DataFim, bloqueio.Motivo);
    }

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