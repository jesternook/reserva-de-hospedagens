using ReservaHospedagens.Api.Data;
using ReservaHospedagens.Api.Modules.Avaliacoes.Models;
using ReservaHospedagens.Api.Modules.Hospedagens.Models;
using ReservaHospedagens.Api.Modules.Hospedagens.Schemas;

namespace ReservaHospedagens.Api.Modules.Hospedagens.Repositories
{
	public interface IHospedagemBuscaRepository
	{
		//metodos de busca 
		Task<(List<HospedagemModel> Hospedagens, int TotalRegistros)> BuscarComFiltrosAsync(FiltroBuscaRequest filtro);
		Task<HospedagemModel?> GetByIdAsync(int id);
		Task<List<AvaliacaoModel>> getUltimasAvaliacoesAsync(int hospedagemId, int quantidade);
	}

}
