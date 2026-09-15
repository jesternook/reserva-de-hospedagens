using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ReservaHospedagens.Api.Modules.Hospedagens.Models
{
	public class BloqueioDisponibilidadeModel
	{
		[Key]
		public int Id { get; set; }

		[Required]
		public int HospedagemId { get; set; }

		[ForeignKey("HospedagemId")]
		public HospedagemModel? Hospedagem { get; set; }

		[Required]
		public DateTime CheckIn { get; set; }

		[Required]
		public DateTime CheckOut { get; set; }

		public string? Motivo { get; set; }
	}
}
