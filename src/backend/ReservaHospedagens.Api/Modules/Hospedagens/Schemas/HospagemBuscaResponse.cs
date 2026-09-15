namespace ReservaHospedagens.Api.Modules.Hospedagens.Schemas
{
	public class HospagemBuscaResponse
	{
		//dto de cada card da listagem publica

		public int Id { get; set; }
		public string Titulo {  get; set; } = string.Empty;
		public string Cidade { get; set; } = string.Empty;
		public decimal PrecoPorNoite { get; set; }
		public int CapacidadeHospedes { get; set; }
		public string? FotosUrl { get; set; } 
		public double MediaAvaliacao { get; set; }
		public int TotalAvaliacoes { get; set; }
	}
}
