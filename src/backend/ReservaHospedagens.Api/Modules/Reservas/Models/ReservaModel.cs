using ReservaHospedagens.Api.Modules.Hospedagens.Models;
using ReservaHospedagens.Api.Modules.Usuarios.Models;
using System.ComponentModel.DataAnnotations;

namespace ReservaHospedagens.Api.Modules.Reservas.Models
{
	public enum StatusReserva
	{
		CONFIRMADA,
		CANCELADA,
		CONCLUIDA,
	}

	public class ReservaModel
	{
		[Key]
		public int Id { get; set; }

		public required int HospedagemId { get; set; }
		public HospedagemModel? Hospedagem { get; set; }

		public required int HospedeId { get; set; }
		public UsuarioModel? Hospede { get; set; }

		// Diárias inteiras: persistidas como DATE. O período é semiaberto [CheckIn, CheckOut).
		public required DateTime CheckIn { get; set; }
		public required DateTime CheckOut { get; set; }

		public required int QuantidadeHospedes { get; set; }
		public required decimal ValorTotal { get; set; }
		public StatusReserva Status { get; set; } = StatusReserva.CONFIRMADA;
		public DateTime CriadoEm { get; set; } = DateTime.UtcNow;
	}
}
