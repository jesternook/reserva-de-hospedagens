using ReservaHospedagens.Api.Modules.Hospedagens.Models;
using ReservaHospedagens.Api.Modules.Hospedagens.Schemas;

namespace ReservaHospedagens.Api.Modules.Hospedagens.Services
{
	public interface IHospedagemBuscaService
	{
		//definição de metodos para busca de hospedagens - listagem publica com filtros e busca por id da hospedagen

		Task<(List<HospedagemBuscaResponse> Hospedagens, int TotalRegistros)> BuscaAsync(FiltroBuscaRequest filtro);
		Task<HospedagemDetalhesPublicoResponse?> GetHospedagemByIdAsync(int id);
	}
}
