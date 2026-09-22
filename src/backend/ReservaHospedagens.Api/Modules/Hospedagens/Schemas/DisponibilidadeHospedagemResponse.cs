using ReservaHospedagens.Api.Common.Disponibilidade;

namespace ReservaHospedagens.Api.Modules.Hospedagens.Schemas
{
	public class DisponibilidadeHospedagemResponse
	{
		public int HospedagemId { get; set; }
		public DateTime Inicio {  get; set; }
		public DateTime Fim { get; set; }
		public List<PeriodoIndisponivelResponse> PeriodosIndisponiveis { get; set; } = [];
	}
}
