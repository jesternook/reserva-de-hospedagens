using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using ReservaHospedagens.Api.Common;
using ReservaHospedagens.Api.Modules.Hospedagens.Schemas;
using ReservaHospedagens.Api.Modules.Hospedagens.Services;

namespace ReservaHospedagens.Api.Modules.Hospedagens.Controllers
{
	[ApiController]
	[Route("api/v1/hospedagens")]
	public class HospedagemBuscaController : ControllerBase
	{
		private readonly IHospedagemBuscaService _buscaService;

		public HospedagemBuscaController(IHospedagemBuscaService buscaService)
		{
			_buscaService = buscaService;
		}

		//GET: api/v1/hospedagens?{filtros}
		[HttpGet]
		[AllowAnonymous]
		[ProducesResponseType(typeof(HospedagemBuscaResponse), StatusCodes.Status200OK)]
		public async Task<IActionResult> Buscar([FromQuery] FiltroBuscaRequest filtro)
		{
			var (hospedagens, totalRegistros) = await _buscaService.BuscaAsync(filtro);

			return Ok(new
			{
				hospedagens = hospedagens,
				totalRegistros,
				pagina = filtro.Pagina,
				tamanhoPagina = filtro.TamanhoPagina
			});
		}

		//GET : api/v1/hospedagens/{id}
		[HttpGet("{id:int}")]
		[AllowAnonymous]
		public async Task<IActionResult> GetHospedagemById(int id)
		{
			var hospedagem = await _buscaService.GetHospedagemByIdAsync(id)
				?? throw new ApiException(StatusCodes.Status404NotFound, "HOSPEDAGEM_NAO_ENCONTRADA", "Hospedagem não encontrada ou indisponível.");

			return Ok(hospedagem);
		}



	}
}
