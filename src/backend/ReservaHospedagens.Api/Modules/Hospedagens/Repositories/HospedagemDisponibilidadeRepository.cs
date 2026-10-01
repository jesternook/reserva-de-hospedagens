using Microsoft.EntityFrameworkCore;
using ReservaHospedagens.Api.Common.Disponibilidade;
using ReservaHospedagens.Api.Data;
using ReservaHospedagens.Api.Modules.Hospedagens.Models;

namespace ReservaHospedagens.Api.Modules.Hospedagens.Repositories
{
	public class HospedagemDisponibilidadeRepository : IHospedagemDisponibilidadeRepository
	{
		private readonly AppDbContext _context;

		//constructor de conexao com dbcontext
		public HospedagemDisponibilidadeRepository(AppDbContext context)
		{
			_context = context;
		}

		//metodo de busca de bloqueios de hospedagem (criados por proprietario)
		//sobreposição semiaberta: [DataInicio, DataFim) cruza [inicio, fim) quando DataInicio < fim e DataFim > inicio
		public async Task<List<BloqueioDisponibilidadeModel>> BuscarBloqueiosAsync(int hospedagemId, DateTime inicio, DateTime fim)
		{
			return await _context.BloqueiosDisponibilidade
				.AsNoTracking()
				.Where(b =>
					b.HospedagemId == hospedagemId &&
					b.DataInicio < fim && b.DataFim > inicio)
				.ToListAsync();
		}

		//metodo para verificação booleana se existe datas de bloqueios conflitantes 
		public async Task<bool> ExisteBloqueiosConflitantesAsync(int hospedagemId, DateTime inicio, DateTime fim)
		{
			return await _context.BloqueiosDisponibilidade
				.AsNoTracking()
				.AnyAsync(b =>
					b.HospedagemId == hospedagemId &&
					b.DataInicio < fim && b.DataFim > inicio);
		}

		//metodo para verificação boolena se hospedagem existe (publicada)
		public async Task<bool> HospedagemPublicadaExisteAsync(int hospedagemId)
		{
			return await _context.Hospedagens
				.AsNoTracking()
				.AnyAsync(h =>
					h.Id == hospedagemId &&
					h.Status == HospedagemModel.StatusHospedagem.PUBLICADO);
		}
	}
}
