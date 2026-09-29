using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using ReservaHospedagens.Api.Common;
using ReservaHospedagens.Api.Modules.Reservas.Models;
using ReservaHospedagens.Api.Modules.Reservas.Schemas;
using ReservaHospedagens.Api.Modules.Reservas.Services;

namespace ReservaHospedagens.Api.Modules.Reservas.Controllers;

[ApiController]
[Route("api/v1/reservas")]
[Authorize]
public class ReservasController : ControllerBase
{
    private readonly IReservaService _service;

    public ReservasController(IReservaService service)
    {
        _service = service;
    }

    [HttpPost]
    [ProducesResponseType(typeof(ReservaResponse), StatusCodes.Status201Created)]
    public async Task<IActionResult> Criar([FromBody] CriarReservaRequest request)
    {
        var resposta = await _service.CriarAsync(request, ObterUsuarioIdLogado());
        return CreatedAtAction(nameof(ObterPorId), new { id = resposta.Id }, resposta);
    }

    [HttpGet]
    [ProducesResponseType(typeof(IEnumerable<ReservaResponse>), StatusCodes.Status200OK)]
    public async Task<IActionResult> Listar([FromQuery] StatusReserva? status)
    {
        var resposta = await _service.ListarAsync(ObterUsuarioIdLogado(), status);
        return Ok(resposta);
    }

    [HttpGet("{id:int}")]
    [ProducesResponseType(typeof(ReservaResponse), StatusCodes.Status200OK)]
    public async Task<IActionResult> ObterPorId(int id)
    {
        var resposta = await _service.ObterPorIdAsync(id, ObterUsuarioIdLogado());
        return Ok(resposta);
    }

    [HttpDelete("{id:int}")]
    [ProducesResponseType(typeof(ReservaResponse), StatusCodes.Status200OK)]
    public async Task<IActionResult> Cancelar(int id)
    {
        var resposta = await _service.CancelarAsync(id, ObterUsuarioIdLogado());
        return Ok(resposta);
    }

    private int ObterUsuarioIdLogado()
    {
        var claimId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;

        if (string.IsNullOrEmpty(claimId) || !int.TryParse(claimId, out var id))
            throw new ApiException(StatusCodes.Status401Unauthorized, "NAO_AUTENTICADO", "Token de acesso sem identificador de usuário válido.");

        return id;
    }
}
