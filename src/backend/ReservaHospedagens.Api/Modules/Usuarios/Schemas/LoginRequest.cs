using System.ComponentModel.DataAnnotations;

namespace ReservaHospedagens.Api.Modules.Usuarios.Schemas;

public class LoginRequest
{
    [Required(ErrorMessage = "O campo 'email' é obrigatório.")]
    [EmailAddress(ErrorMessage = "O campo 'email' deve conter um endereço válido.")]
    public string Email { get; set; } = string.Empty;

    [Required(ErrorMessage = "O campo 'senha' é obrigatório.")]
    public string Senha { get; set; } = string.Empty;
}
