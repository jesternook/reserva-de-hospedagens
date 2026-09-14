namespace ReservaHospedagens.Api.Modules.Usuarios.Schemas;

public record UsuarioResponse(int Id, string Nome, string Email, string Perfil);

public record UsuarioResumo(int Id, string Nome, string Perfil);
