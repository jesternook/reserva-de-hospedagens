namespace ReservaHospedagens.Api.Modules.Hospedagens.Schemas
{
	public class FiltroBuscaRequest
	{
		// dto de parametros do filtro de busca

		public string? Cidade { get; set; }
		public DateTime? CheckIn { get; set; }
		public DateTime? CheckOut { get; set; }
		public decimal? PrecoMinimo { get; set; }
		public decimal? PrecoMaximo { get; set; }
		public int? CapacidadeHospedes { get; set; }

		//Paginação
		public int Pagina { get; set; } = 1;
		public int TamanhoPagina { get; set; } = 10;
	}
}
