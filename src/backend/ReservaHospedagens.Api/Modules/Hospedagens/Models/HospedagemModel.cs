using ReservaHospedagens.Api.Modules.Avaliacoes.Models;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ReservaHospedagens.Api.Modules.Hospedagens.Models
{
	public class HospedagemModel 
	{ 

		public enum StatusHospedagem
		{
			PUBLICADO = 0,
			PAUSADO = 1
		}

		[Key]
		public int Id { get; set; }

		[Required]
		[MaxLength(100)]
		public string Titulo { get; set; } = string.Empty;

		[MaxLength(500)]
		public string Descricao { get; set; } = string.Empty;

		[Required]
		[MaxLength(8)]
		public string CEP { get; set; } = string.Empty;

		[Required]
		[MaxLength(150)]
		public string Logradouro { get; set; } = string.Empty;

		[Required]
		[MaxLength(20)]
		public string Numero { get; set; } = string.Empty;

		[MaxLength(150)]
		public string? Complemento { get; set; }

		[Required]
		[MaxLength(100)]
		public string Bairro { get; set; } = string.Empty;

		[Required]
		[MaxLength(100)]
		public string Cidade { get; set; } = string.Empty;

		[Required]
		[MaxLength(2)]
		public string? Estado { get; set; }

		[Required]
		[Column(TypeName = "decimal(18,2)")]
		public decimal PrecoPorNoite { get; set; }
		public int CapacidadeHospedes { get; set; }
		public StatusHospedagem Status { get; set; } = StatusHospedagem.PUBLICADO; 
		public int ProprietarioId { get; set; } 


		//Listas de navegação (bloqueio, avaliações, fotos) e propriedade auxiliar

		public ICollection<BloqueioDisponibilidadeModel> Bloqueios { get; set; } = new List<BloqueioDisponibilidadeModel>();
		public ICollection<AvaliacaoModel> Avaliacoes { get; set; } = new List<AvaliacaoModel>();
		public ICollection<FotoHospedagemModel> Fotos { get; set; } = new List<FotoHospedagemModel>();
		public string? FotoCapa => Fotos.FirstOrDefault(f => f.IsCapa)?.Url ?? Fotos.FirstOrDefault()?.Url; 

	}
}
