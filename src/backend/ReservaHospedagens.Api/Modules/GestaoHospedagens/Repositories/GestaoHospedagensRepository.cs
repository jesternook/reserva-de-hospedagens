using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Storage;
using ReservaHospedagens.Api.Data;
using ReservaHospedagens.Api.Modules.Hospedagens.Models;

namespace ReservaHospedagens.Api.Modules.GestaoHospedagens.Repositories;

public class GestaoHospedagensRepository : IGestaoHospedagensRepository
{
    private readonly AppDbContext _context;

    public GestaoHospedagensRepository(AppDbContext context)
    {
        _context = context;
    }

    public async Task<HospedagemModel?> ObterPorIdAsync(int id, bool incluirInativas = false)
    {
        var query = _context.Hospedagens.Include(h => h.Fotos).AsQueryable();

        if (!incluirInativas)
        {
            query = query.Where(h => h.Status != HospedagemModel.StatusHospedagem.EXCLUIDO);
        }

        return await query.FirstOrDefaultAsync(h => h.Id == id);
    }

    public async Task<IEnumerable<HospedagemModel>> ListarPorProprietarioAsync(int proprietarioId)
    {
        return await _context.Hospedagens
            .Include(h => h.Fotos)
            .AsNoTracking()
            .Where(h => h.ProprietarioId == proprietarioId && h.Status != HospedagemModel.StatusHospedagem.EXCLUIDO)
            .OrderByDescending(h => h.CriadoEm)
            .ToListAsync();
    }

    public async Task AdicionarAsync(HospedagemModel hospedagem)
    {
        await _context.Hospedagens.AddAsync(hospedagem);
        await _context.SaveChangesAsync();
    }

    public async Task AtualizarAsync(HospedagemModel hospedagem)
    {
        _context.Hospedagens.Update(hospedagem);
        await _context.SaveChangesAsync();
    }

    public async Task AdicionarBloqueioAsync(BloqueioDisponibilidadeModel bloqueio)
    {
        await _context.BloqueiosDisponibilidade.AddAsync(bloqueio);
        await _context.SaveChangesAsync();
    }

    public Task<IDbContextTransaction> IniciarTransacaoAsync() =>
        _context.Database.BeginTransactionAsync();

    // Bloqueio de atualização na linha da hospedagem (SQL Server), o mesmo usado na criação de reserva:
    // bloqueio de datas e exclusão não se intercalam com uma reserva concorrente na mesma hospedagem.
    public virtual async Task BloquearLinhaAsync(int id)
    {
        await _context.Database.ExecuteSqlInterpolatedAsync(
            $"SELECT Id FROM hospedagens WITH (UPDLOCK, ROWLOCK) WHERE Id = {id}");
    }
}