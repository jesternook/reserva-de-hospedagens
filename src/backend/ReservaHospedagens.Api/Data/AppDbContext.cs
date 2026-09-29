using Microsoft.EntityFrameworkCore;
using ReservaHospedagens.Api.Modules.Avaliacoes.Models;
using ReservaHospedagens.Api.Modules.Hospedagens.Models;
using ReservaHospedagens.Api.Modules.Reservas.Models;
using ReservaHospedagens.Api.Modules.Usuarios.Models;

namespace ReservaHospedagens.Api.Data;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<UsuarioModel> Usuarios => Set<UsuarioModel>();
    public DbSet<HospedagemModel> Hospedagens => Set<HospedagemModel>();
    public DbSet<BloqueioDisponibilidadeModel> BloqueiosDisponibilidade => Set<BloqueioDisponibilidadeModel>();
    public DbSet<FotoHospedagemModel> FotosHospedagem => Set<FotoHospedagemModel>();
    public DbSet<AvaliacaoModel> Avaliacoes => Set<AvaliacaoModel>();
    public DbSet<ReservaModel> Reservas => Set<ReservaModel>();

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

        modelBuilder.Entity<HospedagemModel>(hospedagem =>
        {
            hospedagem.ToTable("hospedagens");
            hospedagem.Property(h => h.Titulo).HasMaxLength(150);
            hospedagem.Property(h => h.Descricao).HasMaxLength(500);
            hospedagem.Property(h => h.CEP).HasMaxLength(8);
            hospedagem.Property(h => h.Logradouro).HasMaxLength(150);
            hospedagem.Property(h => h.Numero).HasMaxLength(20);
            hospedagem.Property(h => h.Complemento).HasMaxLength(150);
            hospedagem.Property(h => h.Bairro).HasMaxLength(100);
            hospedagem.Property(h => h.Cidade).HasMaxLength(100);
            hospedagem.Property(h => h.Estado).HasMaxLength(2);
            hospedagem.Property(h => h.PrecoPorNoite).HasPrecision(10, 2);
			hospedagem.Property(h => h.Status).HasConversion<string>().HasMaxLength(20);
            hospedagem.HasOne(h => h.Proprietario)
                .WithMany()
                .HasForeignKey(h => h.ProprietarioId)
                .OnDelete(DeleteBehavior.Restrict);
		});

        modelBuilder.Entity<BloqueioDisponibilidadeModel>(bloqueio =>
        {
            bloqueio.ToTable("disponibilidades_bloqueios");
            bloqueio.Property(b => b.DataInicio).HasColumnType("datetime2");
            bloqueio.Property(b => b.DataFim).HasColumnType("datetime2");
            bloqueio.Property(b => b.Motivo).HasMaxLength(200);
        });
        modelBuilder.Entity<FotoHospedagemModel>(foto =>
        {
            foto.ToTable("hospedagem_fotos");
            foto.Property(f => f.Url).HasMaxLength(500);            
        });

        modelBuilder.Entity<AvaliacaoModel>(avaliacao =>
        {
            avaliacao.ToTable("avaliacoes");
            avaliacao.HasOne(a => a.Hospede)
                .WithMany()
                .HasForeignKey(a => a.HospedeId)
                .OnDelete(DeleteBehavior.Restrict);
            avaliacao.HasOne(a => a.Reserva)
                .WithMany()
                .HasForeignKey(a => a.ReservaId)
                .OnDelete(DeleteBehavior.Restrict);
            avaliacao.HasOne(a => a.Hospedagem)
                .WithMany(h => h.Avaliacoes)
                .HasForeignKey(a => a.HospedagemId)
                .OnDelete(DeleteBehavior.Restrict);
		});

        modelBuilder.Entity<ReservaModel>(reserva =>
        {
            reserva.ToTable("reservas");
            reserva.Property(r => r.CheckIn).HasColumnType("date");
            reserva.Property(r => r.CheckOut).HasColumnType("date");
            reserva.Property(r => r.ValorTotal).HasPrecision(10, 2);
            reserva.Property(r => r.Status).HasConversion<string>().HasMaxLength(20);
            reserva.HasOne(r => r.Hospedagem)
                .WithMany()
                .HasForeignKey(r => r.HospedagemId)
                .OnDelete(DeleteBehavior.Restrict);
            reserva.HasOne(r => r.Hospede)
                .WithMany()
                .HasForeignKey(r => r.HospedeId)
                .OnDelete(DeleteBehavior.Restrict);
            reserva.HasIndex(r => new { r.HospedagemId, r.CheckIn, r.CheckOut, r.Status });
        });
	}
}
