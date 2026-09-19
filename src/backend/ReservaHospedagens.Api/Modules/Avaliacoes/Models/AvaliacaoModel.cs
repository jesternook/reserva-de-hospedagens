using ReservaHospedagens.Api.Modules.Hospedagens.Models;
using ReservaHospedagens.Api.Modules.Reservas.Models;
using ReservaHospedagens.Api.Modules.Usuarios.Models;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ReservaHospedagens.Api.Modules.Avaliacoes.Models
{
	public class AvaliacaoModel
	{
		[Key]
		public int Id { get; set; }

		public required int ReservaId { get; set; }

		[ForeignKey("ReservaId")]
		public ReservaModel? Reserva { get; set; }

		public required int HospedagemId { get; set; }

		[ForeignKey("HospedagemId")]
		public HospedagemModel? Hospedagem { get; set; }
		public required int HospedeId { get; set; }

		[ForeignKey("HospedeId")]
		public UsuarioModel? Hospede { get; set; }

		[Range(1, 5)]
		public required double Nota { get; set; }

		public string? Comentario { get; set; }

		public DateTime CriadoEm { get; set; } = DateTime.UtcNow;
	}
}
