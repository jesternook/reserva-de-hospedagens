using ReservaHospedagens.Api.Modules.Hospedagens.Schemas;

namespace ReservaHospedagens.Api.Modules.Hospedagens.Services
{
	public interface IHospedagemDisponibilidadeService
	{
		Task<DisponibilidadeHospedagemResponse?> GetPeriodosIndisponiveisAsync(int hospedagemId, DisponibilidadeCalendarioRequest request);
		
		//metodo de uso interno 
		Task<bool> ExisteConflitosAsync(int hospedagemId, DateTime inicio, DateTime fim);
	}
}
