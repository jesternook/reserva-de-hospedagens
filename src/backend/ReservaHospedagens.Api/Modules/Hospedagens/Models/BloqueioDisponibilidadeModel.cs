using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ReservaHospedagens.Api.Modules.Hospedagens.Models
{
	public class BloqueioDisponibilidadeModel
	{
		[Key]
		public int Id { get; set; }
		public required int HospedagemId { get; set; }

		[ForeignKey("HospedagemId")]
		public HospedagemModel? Hospedagem { get; set; }
		public required DateTime DataInicio { get; set; }
		public required DateTime DataFim { get; set; }
		public string? Motivo { get; set; }
	}
}
