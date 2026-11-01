using ReservaHospedagens.Api.Modules.GestaoHospedagens.Schemas;

namespace ReservaHospedagens.Api.Modules.GestaoHospedagens.Services;

public interface IGestaoHospedagensService
{
    Task<AcomodacaoResponse> CriarAsync(CriarAcomodacaoRequest request, int proprietarioId);
    Task<AcomodacaoResponse> AtualizarAsync(int id, AtualizarAcomodacaoRequest request, int proprietarioId);
    Task<AcomodacaoResponse> ObterPorIdAsync(int id, int proprietarioId);
    Task<IEnumerable<AcomodacaoResponse>> ListarMinhasAcomodacoesAsync(int proprietarioId);
    Task ExcluirAsync(int id, int proprietarioId);
    Task<BloqueioResponse> CriarBloqueioAsync(int acomodacaoId, CriarBloqueioRequest request, int proprietarioId);
}