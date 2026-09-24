namespace ReservaHospedagens.Api.Modules.GestaoHospedagens.Schemas;

public record FotoResponse(int Id, string Url, bool IsCapa);

public record BloqueioResponse(int Id, DateTime CheckIn, DateTime CheckOut, string? Motivo);

public record AcomodacaoResponse(
    int Id,
    int ProprietarioId,
    string Titulo,
    string Descricao,
    string CEP,
    string Logradouro,
    string Numero,
    string? Complemento,
    string Bairro,
    string Cidade,
    string Estado,
    int CapacidadeHospedes,
    decimal PrecoPorNoite,
    string Status,
    string? FotoCapa,
    List<FotoResponse> Fotos,
    DateTime CriadoEm,
    DateTime AtualizadoEm
);