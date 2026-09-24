using System.ComponentModel.DataAnnotations;

namespace ReservaHospedagens.Api.Modules.GestaoHospedagens.Schemas;

public record CriarBloqueioRequest(
    [Required(ErrorMessage = "A data inicial é obrigatória.")]
    DateTime CheckIn,

    [Required(ErrorMessage = "A data final é obrigatória.")]
    DateTime CheckOut,

    [StringLength(100)]
    string? Motivo
);