using System.ComponentModel.DataAnnotations;

namespace ReservaHospedagens.Api.Modules.Usuarios.Schemas;

public class AlterarSenhaRequest
{
    [Required(ErrorMessage = "O campo 'senhaAtual' é obrigatório.")]
    public string SenhaAtual { get; set; } = string.Empty;

    [Required(ErrorMessage = "O campo 'novaSenha' é obrigatório.")]
    [MinLength(8, ErrorMessage = "A nova senha deve ter no mínimo 8 caracteres.")]
    public string NovaSenha { get; set; } = string.Empty;
}
