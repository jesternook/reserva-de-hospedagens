using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using ReservaHospedagens.Api.Common;
using ReservaHospedagens.Api.Modules.Hospedagens.Schemas;
using ReservaHospedagens.Api.Modules.Hospedagens.Services;

namespace ReservaHospedagens.Api.Modules.Hospedagens.Controllers
{
	[ApiController]
	[Route("api/v1/hospedagens")]
	public class HospedagemDisponibilidadeController : ControllerBase
	{
		private readonly IHospedagemDisponibilidadeService _service;

		public HospedagemDisponibilidadeController(IHospedagemDisponibilidadeService service)
		{
			_service = service;
		}

		//GET : api/v1/hospedagens/{id}/disponibilidade
		[HttpGet("{id:int}/disponibilidade")]
		[AllowAnonymous]
		[ProducesResponseType(typeof(DisponibilidadeHospedagemResponse), StatusCodes.Status200OK)]
		public async Task<IActionResult> GetDisponibilidade(int id, [FromQuery] DisponibilidadeCalendarioRequest request)
		{
			var disponibilidade = await _service.GetPeriodosIndisponiveisAsync(id, request)
				?? throw new ApiException(StatusCodes.Status404NotFound, "HOSPEDAGEM_NAO_ENCONTRADA", "Hospedagem não encontrada ou indisponível.");

			return Ok(disponibilidade);
		}
	}
}
