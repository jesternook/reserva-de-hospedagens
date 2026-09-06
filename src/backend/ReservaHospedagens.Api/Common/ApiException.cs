namespace ReservaHospedagens.Api.Common;

public class ApiException(int statusCode, string erro, string mensagem, object? detalhes = null)
    : Exception(mensagem)
{
    public int StatusCode { get; } = statusCode;
    public string Erro { get; } = erro;
    public object? Detalhes { get; } = detalhes;
}
