namespace ReservaHospedagens.Api.Modules.Hospedagens.Schemas
{
	public class HospedagemBuscaResponse
	{
		//dto de cada card da listagem publica

		public int Id { get; set; }
		public string Titulo {  get; set; } = string.Empty;
		public string Cidade { get; set; } = string.Empty;
		public string Estado {  get; set; } = string.Empty;
		public decimal PrecoPorNoite { get; set; }
		public int CapacidadeHospedes { get; set; }
		public string? FotoCapa {  get; set; }
		public List<string> Fotos { get; set; } = [];
		public double MediaAvaliacao { get; set; }
		public int TotalAvaliacoes { get; set; }
	}
}
