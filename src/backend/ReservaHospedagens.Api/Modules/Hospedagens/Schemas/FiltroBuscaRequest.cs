using System.ComponentModel.DataAnnotations;

namespace ReservaHospedagens.Api.Modules.Hospedagens.Schemas
{
	public class FiltroBuscaRequest
	{
		// dto de parametros do filtro de busca

		public string? Cidade { get; set; }
		public string? Estado { get; set; }
		public DateTime? CheckIn { get; set; }
		public DateTime? CheckOut { get; set; }

		[Range(0, double.MaxValue)]
		public decimal? PrecoMinimo { get; set; }

		[Range(0, double.MaxValue)]
		public decimal? PrecoMaximo { get; set; }

		[Range(1, int.MaxValue)]
		public int? CapacidadeHospedes { get; set; }

		//Paginação
		[Range (1, int.MaxValue)]
		public int Pagina { get; set; } = 1;

		[Range (1, 50)]
		public int TamanhoPagina { get; set; } = 10;
	}
}
