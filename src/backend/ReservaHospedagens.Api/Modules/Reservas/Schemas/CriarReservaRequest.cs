using System.ComponentModel.DataAnnotations;

namespace ReservaHospedagens.Api.Modules.Reservas.Schemas;

public record CriarReservaRequest(
    [Range(1, int.MaxValue, ErrorMessage = "A hospedagem é obrigatória.")]
    int HospedagemId,

    [Required(ErrorMessage = "A data de check-in é obrigatória.")]
    DateOnly? CheckIn,

    [Required(ErrorMessage = "A data de check-out é obrigatória.")]
    DateOnly? CheckOut,

    [Range(1, int.MaxValue, ErrorMessage = "A reserva deve ter pelo menos 1 hóspede.")]
    int QuantidadeHospedes
);
