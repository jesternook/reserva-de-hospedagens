using Microsoft.AspNetCore.Mvc;
using ReservaHospedagens.Api.Modules.Usuarios.Schemas;
using ReservaHospedagens.Api.Modules.Usuarios.Services;

namespace ReservaHospedagens.Api.Modules.Usuarios.Controllers;

[ApiController]
[Route("api/v1/usuarios")]
public class UsuariosController(IUsuarioService usuarioService) : ControllerBase
{
    [HttpPost]
    [ProducesResponseType(typeof(UsuarioResponse), StatusCodes.Status201Created)]
    public async Task<IActionResult> Registrar(RegistrarUsuarioRequest request)
    {
        var usuario = await usuarioService.RegistrarAsync(request);
        return Created($"/api/v1/usuarios/{usuario.Id}", usuario);
    }
}
