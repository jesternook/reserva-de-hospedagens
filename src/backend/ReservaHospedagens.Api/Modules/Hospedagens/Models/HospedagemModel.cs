using ReservaHospedagens.Api.Modules.Avaliacoes.Models;
using ReservaHospedagens.Api.Modules.Usuarios.Models;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ReservaHospedagens.Api.Modules.Hospedagens.Models
{
	public class HospedagemModel 
	{ 

		public enum StatusHospedagem
		{
			PUBLICADO = 0,
			PAUSADO = 1,
			EXCLUIDO = 2
		}

		[Key]
		public int Id { get; set; }

		[MaxLength(100)]
		public required string Titulo { get; set; } = string.Empty;

		[MaxLength(500)]
		public string Descricao { get; set; } = string.Empty;

		[MaxLength(8)]
		public required string CEP { get; set; } = string.Empty;

		[MaxLength(150)]
		public required string Logradouro { get; set; } = string.Empty;

		[MaxLength(20)]
		public required string Numero { get; set; } = string.Empty;

		[MaxLength(150)]
		public string? Complemento { get; set; }

		[MaxLength(100)]
		public required string Bairro { get; set; } = string.Empty;

		[MaxLength(100)]
		public required string Cidade { get; set; } = string.Empty;

		[MaxLength(2)]
		public required string? Estado { get; set; }

		[Column(TypeName = "decimal(18,2)")]
		public required decimal PrecoPorNoite { get; set; }
		public int CapacidadeHospedes { get; set; }
		public StatusHospedagem Status { get; set; } = StatusHospedagem.PUBLICADO;

		public required int ProprietarioId { get; set; }

		[ForeignKey("ProprietarioId")]
		public UsuarioModel? Proprietario { get; set; }
		public DateTime CriadoEm { get; set; }
		public DateTime AtualizadoEm { get; set; }


		//Listas de navegação (bloqueio, avaliações, fotos) e propriedade auxiliar

		public ICollection<BloqueioDisponibilidadeModel> Bloqueios { get; set; } = new List<BloqueioDisponibilidadeModel>();
		public ICollection<AvaliacaoModel> Avaliacoes { get; set; } = new List<AvaliacaoModel>();
		public ICollection<FotoHospedagemModel> Fotos { get; set; } = new List<FotoHospedagemModel>();

		[NotMapped]
		public string? FotoCapa => Fotos.FirstOrDefault(f => f.IsCapa)?.Url ?? Fotos.FirstOrDefault()?.Url; 
	}
}
