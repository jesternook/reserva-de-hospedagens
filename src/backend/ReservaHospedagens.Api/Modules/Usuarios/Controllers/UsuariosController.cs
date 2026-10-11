using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using ReservaHospedagens.Api.Common;
using ReservaHospedagens.Api.Modules.Usuarios.Schemas;
using ReservaHospedagens.Api.Modules.Usuarios.Services;

namespace ReservaHospedagens.Api.Modules.Usuarios.Controllers;

[ApiController]
[Route("api/v1/usuarios")]
[Authorize]
public class UsuariosController(IUsuarioService usuarioService) : ControllerBase
{
    [HttpPost]
    [AllowAnonymous]
    [ProducesResponseType(typeof(UsuarioResponse), StatusCodes.Status201Created)]
    public async Task<IActionResult> Registrar(RegistrarUsuarioRequest request)
    {
        var usuario = await usuarioService.RegistrarAsync(request);
        return CreatedAtAction(nameof(ObterPorId), new { id = usuario.Id }, usuario);
    }

    [HttpGet("{id:int}")]
    [ProducesResponseType(typeof(UsuarioResponse), StatusCodes.Status200OK)]
    public async Task<IActionResult> ObterPorId(int id)
    {
        var usuario = await usuarioService.ObterPorIdAsync(id, ObterUsuarioIdLogado());
        return Ok(usuario);
    }

    [HttpPut("{id:int}")]
    [ProducesResponseType(typeof(UsuarioResponse), StatusCodes.Status200OK)]
    public async Task<IActionResult> Atualizar(int id, AtualizarUsuarioRequest request)
    {
        var usuario = await usuarioService.AtualizarAsync(id, request, ObterUsuarioIdLogado());
        return Ok(usuario);
    }

    [HttpPut("{id:int}/senha")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    public async Task<IActionResult> AlterarSenha(int id, AlterarSenhaRequest request)
    {
        await usuarioService.AlterarSenhaAsync(id, request, ObterUsuarioIdLogado());
        return NoContent();
    }

    [HttpDelete("{id:int}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    public async Task<IActionResult> Excluir(int id)
    {
        await usuarioService.ExcluirAsync(id, ObterUsuarioIdLogado());
        return NoContent();
    }

    private int ObterUsuarioIdLogado()
    {
        var claimId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;

        if (string.IsNullOrEmpty(claimId) || !int.TryParse(claimId, out var id))
            throw new ApiException(StatusCodes.Status401Unauthorized, "NAO_AUTENTICADO", "Token de acesso sem identificador de usuário válido.");

        return id;
    }
}
