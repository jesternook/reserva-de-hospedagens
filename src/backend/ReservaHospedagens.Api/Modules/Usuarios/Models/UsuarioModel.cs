namespace ReservaHospedagens.Api.Modules.Usuarios.Models;

public enum PerfilUsuario
{
    HOSPEDE,
    PROPRIETARIO,
}

public class UsuarioModel
{
    public int Id { get; set; }
    public required string Nome { get; set; }
    public required string Email { get; set; }
    public required string SenhaHash { get; set; }
    public PerfilUsuario Perfil { get; set; }
    public DateTime CriadoEm { get; set; } = DateTime.UtcNow;
}
