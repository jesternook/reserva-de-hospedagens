namespace ReservaHospedagens.Api.Modules.Hospedagens.Schemas
{
	public class AvaliacaoResumoResponse
	{
		public double Nota { get; set; }
		public string? Comentario {  get; set; }
		public string NomeHospede { get; set; } = string.Empty;
		public DateTime CriadoEm { get; set; }
	}
}
