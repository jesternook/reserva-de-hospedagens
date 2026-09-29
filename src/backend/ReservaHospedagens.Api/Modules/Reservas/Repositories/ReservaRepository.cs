using Microsoft.EntityFrameworkCore;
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

    public async Task<HospedagemModel?> ObterHospedagemAsync(int hospedagemId)
    {
        return await _context.Hospedagens
            .AsNoTracking()
            .FirstOrDefaultAsync(h => h.Id == hospedagemId);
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
