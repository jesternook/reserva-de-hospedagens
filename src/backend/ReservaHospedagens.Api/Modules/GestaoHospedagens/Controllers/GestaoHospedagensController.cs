using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using ReservaHospedagens.Api.Modules.GestaoHospedagens.Schemas;
using ReservaHospedagens.Api.Modules.GestaoHospedagens.Services;

namespace ReservaHospedagens.Api.Modules.GestaoHospedagens.Controllers;

[ApiController]
[Route("api/v1/gestao-hospedagens")]
[Authorize(Roles = "PROPRIETARIO")]
public class GestaoHospedagensController : ControllerBase
{
    private readonly IGestaoHospedagensService _service;

    public GestaoHospedagensController(IGestaoHospedagensService service)
    {
        _service = service;
    }

    [HttpPost]
    public async Task<IActionResult> Criar([FromBody] CriarAcomodacaoRequest request)
    {
        var usuarioId = ObterUsuarioIdLogado();
        var resposta = await _service.CriarAsync(request, usuarioId);
        return CreatedAtAction(nameof(ObterPorId), new { id = resposta.Id }, resposta);
    }

    [HttpGet("{id:int}")]
    [AllowAnonymous]
    public async Task<IActionResult> ObterPorId(int id)
    {
        try
        {
            var resposta = await _service.ObterPorIdAsync(id);
            return Ok(resposta);
        }
        catch (KeyNotFoundException ex)
        {
            return NotFound(new { mensagem = ex.Message });
        }
    }

    [HttpGet("minhas-propriedades")]
    public async Task<IActionResult> ListarMinhasPropriedades()
    {
        var usuarioId = ObterUsuarioIdLogado();
        var resposta = await _service.ListarMinhasAcomodacoesAsync(usuarioId);
        return Ok(resposta);
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Atualizar(int id, [FromBody] AtualizarAcomodacaoRequest request)
    {
        try
        {
            var usuarioId = ObterUsuarioIdLogado();
            var resposta = await _service.AtualizarAsync(id, request, usuarioId);
            return Ok(resposta);
        }
        catch (KeyNotFoundException ex)
        {
            return NotFound(new { mensagem = ex.Message });
        }
        catch (UnauthorizedAccessException )
        {
            return Forbid();
        }
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Excluir(int id)
    {
        try
        {
            var usuarioId = ObterUsuarioIdLogado();
            await _service.ExcluirAsync(id, usuarioId);
            return NoContent();
        }
        catch (KeyNotFoundException ex)
        {
            return NotFound(new { mensagem = ex.Message });
        }
        catch (UnauthorizedAccessException )
        {
            return Forbid();
        }
    }

    [HttpPost("{id:int}/bloqueios")]
    public async Task<IActionResult> CriarBloqueio(int id, [FromBody] CriarBloqueioRequest request)
    {
        try
        {
            var usuarioId = ObterUsuarioIdLogado();
            var resposta = await _service.CriarBloqueioAsync(id, request, usuarioId);
            return Created(string.Empty, resposta);
        }
        catch (KeyNotFoundException ex)
        {
            return NotFound(new { mensagem = ex.Message });
        }
        catch (UnauthorizedAccessException )
        {
            return Forbid();
        }
        catch (InvalidOperationException ex)
        {
            return BadRequest(new { mensagem = ex.Message });
        }
    }

    private int ObterUsuarioIdLogado()
    {
        var claimId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value
                      ?? User.FindFirst("id")?.Value;

        if (string.IsNullOrEmpty(claimId) || !int.TryParse(claimId, out var id))
        {
            throw new UnauthorizedAccessException("Usuário não autenticado ou identificador inválido no token.");
        }

        return id;
    }
}