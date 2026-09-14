using Microsoft.EntityFrameworkCore;
using ReservaHospedagens.Api.Modules.Usuarios.Models;

namespace ReservaHospedagens.Api.Data;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<UsuarioModel> Usuarios => Set<UsuarioModel>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<UsuarioModel>(usuario =>
        {
            usuario.ToTable("usuarios");
            usuario.HasIndex(u => u.Email).IsUnique();
            usuario.Property(u => u.Nome).HasMaxLength(150);
            usuario.Property(u => u.Email).HasMaxLength(150);
            usuario.Property(u => u.Perfil).HasConversion<string>().HasMaxLength(20);
        });
    }
}
