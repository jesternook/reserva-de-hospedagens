using System.ComponentModel.DataAnnotations;

namespace ReservaHospedagens.Api.Modules.GestaoHospedagens.Schemas;

public record CriarAcomodacaoRequest(
    [Required(ErrorMessage = "O título é obrigatório.")]
    [StringLength(100, MinimumLength = 5, ErrorMessage = "O título deve ter entre 5 e 100 caracteres.")]
    string Titulo,

    [StringLength(500, ErrorMessage = "A descrição deve ter no máximo 500 caracteres.")]
    string Descricao,

    [Required(ErrorMessage = "O CEP é obrigatório.")]
    [StringLength(8, MinimumLength = 8, ErrorMessage = "O CEP deve ter exatamente 8 dígitos.")]
    string CEP,

    [Required(ErrorMessage = "O logradouro é obrigatório.")]
    [StringLength(150)]
    string Logradouro,

    [Required(ErrorMessage = "O número é obrigatório.")]
    [StringLength(20)]
    string Numero,

    [StringLength(150)]
    string? Complemento,

    [Required(ErrorMessage = "O bairro é obrigatório.")]
    [StringLength(100)]
    string Bairro,

    [Required(ErrorMessage = "A cidade é obrigatória.")]
    [StringLength(100)]
    string Cidade,

    [Required(ErrorMessage = "O estado é obrigatório.")]
    [StringLength(2, MinimumLength = 2, ErrorMessage = "A UF deve conter 2 letras.")]
    string Estado,

    [Range(1, int.MaxValue, ErrorMessage = "A capacidade mínima é de 1 hóspede.")]
    int CapacidadeHospedes,

    [Range(0.01, double.MaxValue, ErrorMessage = "O preço da diária deve ser superior a zero.")]
    decimal PrecoPorNoite,

    List<string>? FotosUrls
);