namespace ReservaHospedagens.Api.Common.Disponibilidade
{
	public class PeriodoIndisponivelResponse
	{
		public DateTime DataInicio { get; set; }
		public DateTime DataFim { get; set; }
		public OrigemIndisponibilidade Origem {  get; set; }
	}
}
