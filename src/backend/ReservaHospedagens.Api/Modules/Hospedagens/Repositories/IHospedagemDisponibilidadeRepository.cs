using ReservaHospedagens.Api.Modules.Hospedagens.Models;

namespace ReservaHospedagens.Api.Modules.Hospedagens.Repositories
{
	public interface IHospedagemDisponibilidadeRepository
	{
		Task<List<BloqueioDisponibilidadeModel>> BuscarBloqueiosAsync(int hospedagemId, DateTime inicio, DateTime fim);
		Task<bool> HospedagemPublicadaExisteAsync(int hospedagemId);
		Task<bool> ExisteBloqueiosConflitantesAsync(int hospedagemId, DateTime inicio, DateTime fim);
	}
}
