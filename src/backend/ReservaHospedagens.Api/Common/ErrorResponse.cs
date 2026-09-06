namespace ReservaHospedagens.Api.Common;

public record ErrorResponse(string Erro, string Mensagem, object? Detalhes = null);
