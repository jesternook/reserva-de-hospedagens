using Microsoft.EntityFrameworkCore;
using ReservaHospedagens.Api.Data;
using ReservaHospedagens.Api.Modules.Hospedagens.Models;
using ReservaHospedagens.Api.Modules.Reservas.Models;
using ReservaHospedagens.Api.Modules.Usuarios.Models;

namespace ReservaHospedagens.Api.Modules.Usuarios.Repositories;

public class UsuarioRepository(AppDbContext db) : IUsuarioRepository
{
    public Task<UsuarioModel?> ObterPorIdAsync(int id) =>
        db.Usuarios.SingleOrDefaultAsync(u => u.Id == id && u.ExcluidoEm == null);

    public Task<UsuarioModel?> ObterPorEmailAsync(string email) =>
        db.Usuarios.SingleOrDefaultAsync(u => u.Email == email && u.ExcluidoEm == null);

    public Task<bool> EmailExisteAsync(string email, int? ignorarUsuarioId = null) =>
        db.Usuarios.AnyAsync(u => u.Email == email && u.Id != ignorarUsuarioId);

    public async Task<UsuarioModel> AdicionarAsync(UsuarioModel usuario)
    {
        db.Usuarios.Add(usuario);
        await db.SaveChangesAsync();
        return usuario;
    }

    public Task AtualizarAsync(UsuarioModel usuario)
    {
        db.Usuarios.Update(usuario);
        return db.SaveChangesAsync();
    }

    // Reserva CONFIRMADA ativa = check-out depois de hoje (futura ou em andamento), como na exclusão de hospedagem.
    public Task<bool> PossuiReservaConfirmadaAtivaAsync(int usuarioId, DateTime hoje) =>
        db.Reservas.AnyAsync(r => r.HospedeId == usuarioId && r.Status == StatusReserva.CONFIRMADA && r.CheckOut > hoje);

    public Task<bool> PossuiHospedagemNaoExcluidaAsync(int usuarioId) =>
        db.Hospedagens.AnyAsync(h => h.ProprietarioId == usuarioId && h.Status != HospedagemModel.StatusHospedagem.EXCLUIDO);
}
