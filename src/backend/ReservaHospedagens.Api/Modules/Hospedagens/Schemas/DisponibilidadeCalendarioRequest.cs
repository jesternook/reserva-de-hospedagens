using System.ComponentModel.DataAnnotations;

namespace ReservaHospedagens.Api.Modules.Hospedagens.Schemas
{
	public class DisponibilidadeCalendarioRequest
	{
		public DateTime? Inicio { get; set; }

		public DateTime? Fim { get; set; }
	}
}
