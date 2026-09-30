using Microsoft.EntityFrameworkCore.Storage;
using ReservaHospedagens.Api.Modules.Hospedagens.Models;

namespace ReservaHospedagens.Api.Modules.GestaoHospedagens.Repositories;

public interface IGestaoHospedagensRepository
{
    Task<HospedagemModel?> ObterPorIdAsync(int id, bool incluirInativas = false);
    Task<IEnumerable<HospedagemModel>> ListarPorProprietarioAsync(int proprietarioId);
    Task AdicionarAsync(HospedagemModel hospedagem);
    Task AtualizarAsync(HospedagemModel hospedagem);
    Task AdicionarBloqueioAsync(BloqueioDisponibilidadeModel bloqueio);
    Task<IDbContextTransaction> IniciarTransacaoAsync();
    Task BloquearLinhaAsync(int id);
}