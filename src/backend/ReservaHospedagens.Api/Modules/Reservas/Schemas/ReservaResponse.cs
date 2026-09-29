namespace ReservaHospedagens.Api.Modules.Reservas.Schemas;

public record ReservaResponse(
    int Id,
    int HospedagemId,
    int HospedeId,
    DateOnly CheckIn,
    DateOnly CheckOut,
    int QuantidadeHospedes,
    decimal ValorTotal,
    string Status,
    DateTime CriadoEm
);
