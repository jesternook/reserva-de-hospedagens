namespace ReservaHospedagens.Api.Modules.Usuarios.Schemas;

public record LoginResponse(string Token, int ExpiresIn, UsuarioResumo Usuario);
