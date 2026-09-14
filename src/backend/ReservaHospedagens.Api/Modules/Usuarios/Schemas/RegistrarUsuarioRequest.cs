using System.ComponentModel.DataAnnotations;

namespace ReservaHospedagens.Api.Modules.Usuarios.Schemas;

public class RegistrarUsuarioRequest
{
    [Required(ErrorMessage = "O campo 'nome' é obrigatório.")]
    [MaxLength(150)]
    public string Nome { get; set; } = string.Empty;

    [Required(ErrorMessage = "O campo 'email' é obrigatório.")]
    [EmailAddress(ErrorMessage = "O campo 'email' deve conter um endereço válido.")]
    [MaxLength(150)]
    public string Email { get; set; } = string.Empty;

    [Required(ErrorMessage = "O campo 'senha' é obrigatório.")]
    [MinLength(8, ErrorMessage = "A senha deve ter no mínimo 8 caracteres.")]
    public string Senha { get; set; } = string.Empty;

    [Required(ErrorMessage = "O campo 'perfil' é obrigatório.")]
    [RegularExpression("^(HOSPEDE|PROPRIETARIO)$", ErrorMessage = "O campo 'perfil' deve ser HOSPEDE ou PROPRIETARIO.")]
    public string Perfil { get; set; } = string.Empty;
}
