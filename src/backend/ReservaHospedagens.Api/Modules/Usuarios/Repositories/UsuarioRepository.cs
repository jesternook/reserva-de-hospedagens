using Microsoft.EntityFrameworkCore;
using ReservaHospedagens.Api.Data;
using ReservaHospedagens.Api.Modules.Usuarios.Models;

namespace ReservaHospedagens.Api.Modules.Usuarios.Repositories;

public class UsuarioRepository(AppDbContext db) : IUsuarioRepository
{
    public Task<UsuarioModel?> ObterPorEmailAsync(string email) =>
        db.Usuarios.SingleOrDefaultAsync(u => u.Email == email);

    public Task<bool> EmailExisteAsync(string email) =>
        db.Usuarios.AnyAsync(u => u.Email == email);

    public async Task<UsuarioModel> AdicionarAsync(UsuarioModel usuario)
    {
        db.Usuarios.Add(usuario);
        await db.SaveChangesAsync();
        return usuario;
    }
}
