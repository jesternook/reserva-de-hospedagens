using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using ReservaHospedagens.Api.Data;
using ReservaHospedagens.Api.Modules.GestaoHospedagens.Repositories;
using ReservaHospedagens.Api.Modules.Hospedagens.Models;
using ReservaHospedagens.Api.Modules.Reservas.Models;
using ReservaHospedagens.Api.Modules.Reservas.Repositories;
using ReservaHospedagens.Api.Modules.Usuarios.Models;

namespace ReservaHospedagens.Tests;

// Banco relacional real (SQLite em memória) por teste: o schema vem do mesmo AppDbContext da API e
// existe enquanto a conexão estiver aberta. Cada teste cria o seu e o descarta ao final.
public sealed class BancoDeTeste : IDisposable
{
    private readonly SqliteConnection _conexao;

    public BancoDeTeste()
    {
        _conexao = new SqliteConnection("DataSource=:memory:");
        _conexao.Open();

        using var contexto = NovoContexto();
        contexto.Database.EnsureCreated();
    }

    // Contexto novo sobre a mesma conexão: o que foi semeado num contexto é lido do banco pelo outro.
    public AppDbContext NovoContexto() =>
        new(new DbContextOptionsBuilder<AppDbContext>().UseSqlite(_conexao).Options);

    public int CriarUsuario(PerfilUsuario perfil, string? email = null, string? senha = null)
    {
        using var contexto = NovoContexto();
        var usuario = new UsuarioModel
        {
            Nome = $"Usuário {perfil}",
            Email = email ?? $"{Guid.NewGuid():N}@teste.local",
            SenhaHash = senha is null ? "hash" : BCrypt.Net.BCrypt.HashPassword(senha, 4),
            Perfil = perfil,
        };
        contexto.Usuarios.Add(usuario);
        contexto.SaveChanges();
        return usuario.Id;
    }

    public int CriarHospedagem(int proprietarioId, int capacidade = 4, decimal precoPorNoite = 250m, string cidade = "Belo Horizonte", string estado = "MG", HospedagemModel.StatusHospedagem status = HospedagemModel.StatusHospedagem.PUBLICADO)
    {
        using var contexto = NovoContexto();
        var hospedagem = new HospedagemModel
        {
            ProprietarioId = proprietarioId,
            Titulo = "Casa de teste",
            CEP = "30000000",
            Logradouro = "Rua de Teste",
            Numero = "100",
            Bairro = "Centro",
            Cidade = cidade,
            Estado = estado,
            CapacidadeHospedes = capacidade,
            PrecoPorNoite = precoPorNoite,
            Status = status,
            CriadoEm = DateTime.UtcNow,
            AtualizadoEm = DateTime.UtcNow,
        };
        contexto.Hospedagens.Add(hospedagem);
        contexto.SaveChanges();
        return hospedagem.Id;
    }

    // Semeia a reserva direto no banco, com qualquer status, sem passar pelas regras do service.
    public int CriarReserva(int hospedagemId, int hospedeId, DateOnly checkIn, DateOnly checkOut, StatusReserva status)
    {
        using var contexto = NovoContexto();
        var reserva = new ReservaModel
        {
            HospedagemId = hospedagemId,
            HospedeId = hospedeId,
            CheckIn = checkIn.ToDateTime(TimeOnly.MinValue),
            CheckOut = checkOut.ToDateTime(TimeOnly.MinValue),
            QuantidadeHospedes = 1,
            ValorTotal = 100m,
            Status = status,
        };
        contexto.Reservas.Add(reserva);
        contexto.SaveChanges();
        return reserva.Id;
    }

	public int CriarBloqueio(int hospedagemId, DateTime inicio, DateTime fim, string? motivo = null)
	{
		using var contexto = NovoContexto();

		var bloqueio = new BloqueioDisponibilidadeModel
		{
			HospedagemId = hospedagemId,
			DataInicio = inicio,
			DataFim = fim,
			Motivo = motivo
		};

		contexto.BloqueiosDisponibilidade.Add(bloqueio);
		contexto.SaveChanges();

		return bloqueio.Id;
	}

	public void Dispose() => _conexao.Dispose();
}


// O SQLite não tem UPDLOCK. Só a leitura com bloqueio de linha é trocada por uma leitura simples;
// transação, consultas de conflito e gravação continuam as do repositório real.
public class ReservaRepositorySemBloqueio : ReservaRepository
{
    private readonly AppDbContext _contexto;

    public ReservaRepositorySemBloqueio(AppDbContext contexto) : base(contexto) => _contexto = contexto;

    public override Task<HospedagemModel?> ObterHospedagemComBloqueioDeLinhaAsync(int hospedagemId) =>
        _contexto.Hospedagens.AsNoTracking().FirstOrDefaultAsync(h => h.Id == hospedagemId);
}

public class GestaoHospedagensRepositorySemBloqueio(AppDbContext contexto) : GestaoHospedagensRepository(contexto)
{
    public override Task BloquearLinhaAsync(int id) => Task.CompletedTask;
}
