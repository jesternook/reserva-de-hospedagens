namespace ReservaHospedagens.Api.Modules.Hospedagens.Schemas
{
	public class HospedagemDetalhesPublicoResponse
	{
		//dto de pagina da hospedagem publica (pre-reserva)
		public int Id { get; set; }
		public string Titulo { get; set; } = string.Empty;
		public string Cidade { get; set; } = string.Empty;
		public string Estado {  get; set; } = string.Empty;
		public string Descricao {  get; set; } = string.Empty;
		public decimal PrecoPorNoite { get; set; }
		public int CapacidadeHospedes { get; set; }
		public string? FotoCapa { get; set; }
		public List<string> Fotos { get; set; }
		public double MediaAvaliacao { get; set; }
		public int TotalAvaliacoes { get; set; }
		public List<AvaliacaoResumoResponse> Avaliacoes { get; set; }
	}
}
