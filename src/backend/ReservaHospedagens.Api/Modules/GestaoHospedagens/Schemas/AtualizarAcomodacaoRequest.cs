using System.ComponentModel.DataAnnotations;

namespace ReservaHospedagens.Api.Modules.GestaoHospedagens.Schemas;

public record AtualizarAcomodacaoRequest(
    [Required(ErrorMessage = "O título é obrigatório.")]
    [StringLength(100, MinimumLength = 5)]
    string Titulo,

    [StringLength(500)]
    string Descricao,

    [Range(1, int.MaxValue, ErrorMessage = "A capacidade mínima é de 1 hóspede.")]
    int CapacidadeHospedes,

    [Range(0.01, double.MaxValue, ErrorMessage = "O preço da diária deve ser superior a zero.")]
    decimal PrecoPorNoite,

    [RegularExpression("^(PUBLICADO|PAUSADO)$", ErrorMessage = "O status deve ser PUBLICADO ou PAUSADO.")]
    string Status
);