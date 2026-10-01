using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Storage;
using ReservaHospedagens.Api.Data;
using ReservaHospedagens.Api.Modules.Hospedagens.Models;
using ReservaHospedagens.Api.Modules.Reservas.Models;

namespace ReservaHospedagens.Api.Modules.Reservas.Repositories;

public class ReservaRepository : IReservaRepository
{
    private readonly AppDbContext _context;

    public ReservaRepository(AppDbContext context)
    {
        _context = context;
    }

    public Task<IDbContextTransaction> IniciarTransacaoAsync() =>
        _context.Database.BeginTransactionAsync();

    // Lê a hospedagem com bloqueio de atualização na linha (SQL Server). Dentro de uma transação, outra
    // criação de reserva para a mesma hospedagem espera aqui até esta confirmar ou desfazer.
    public virtual async Task<HospedagemModel?> ObterHospedagemComBloqueioDeLinhaAsync(int hospedagemId)
    {
        return await _context.Hospedagens
            .FromSqlInterpolated($"SELECT * FROM hospedagens WITH (UPDLOCK, ROWLOCK) WHERE Id = {hospedagemId}")
            .AsNoTracking()
            .FirstOrDefaultAsync();
    }

    public async Task<ReservaModel?> ObterPorIdAsync(int id)
    {
        return await _context.Reservas
            .Include(r => r.Hospedagem)
            .FirstOrDefaultAsync(r => r.Id == id);
    }

    // Reservas em que o usuário é o hóspede ou o proprietário da hospedagem reservada.
    public async Task<IEnumerable<ReservaModel>> ListarDoUsuarioAsync(int usuarioId, StatusReserva? status)
    {
        var query = _context.Reservas
            .AsNoTracking()
            .Where(r => r.HospedeId == usuarioId || r.Hospedagem!.ProprietarioId == usuarioId);

        if (status.HasValue)
            query = query.Where(r => r.Status == status.Value);

        return await query
            .OrderByDescending(r => r.CheckIn)
            .ThenByDescending(r => r.Id)
            .ToListAsync();
    }

    // Sobreposição semiaberta: [CheckIn, CheckOut) cruza [inicio, fim) quando CheckIn < fim e CheckOut > inicio.
    private IQueryable<ReservaModel> ConfirmadasNoPeriodo(DateTime inicio, DateTime fim) =>
        _context.Reservas
            .AsNoTracking()
            .Where(r => r.Status == StatusReserva.CONFIRMADA && r.CheckIn < fim && r.CheckOut > inicio);

    public async Task<List<ReservaModel>> ListarConfirmadasNoPeriodoAsync(int hospedagemId, DateTime inicio, DateTime fim)
    {
        return await ConfirmadasNoPeriodo(inicio, fim)
            .Where(r => r.HospedagemId == hospedagemId)
            .OrderBy(r => r.CheckIn)
            .ToListAsync();
    }

    public async Task<bool> ExisteConfirmadaNoPeriodoAsync(int hospedagemId, DateTime inicio, DateTime fim)
    {
        return await ConfirmadasNoPeriodo(inicio, fim)
            .AnyAsync(r => r.HospedagemId == hospedagemId);
    }

    public IQueryable<int> HospedagensComConfirmadaNoPeriodo(DateTime inicio, DateTime fim) =>
        ConfirmadasNoPeriodo(inicio, fim).Select(r => r.HospedagemId);

    public async Task AdicionarAsync(ReservaModel reserva)
    {
        await _context.Reservas.AddAsync(reserva);
        await _context.SaveChangesAsync();
    }

    public async Task AtualizarAsync(ReservaModel reserva)
    {
        _context.Reservas.Update(reserva);
        await _context.SaveChangesAsync();
    }
}
