using Microsoft.EntityFrameworkCore;
using ReservaHospedagens.Api.Data;
using ReservaHospedagens.Api.Modules.Avaliacoes.Models;
using ReservaHospedagens.Api.Modules.Hospedagens.Models;
using ReservaHospedagens.Api.Modules.Hospedagens.Schemas;

namespace ReservaHospedagens.Api.Modules.Hospedagens.Repositories
{
	public class HospedagemBuscaRepository : IHospedagemBuscaRepository
	{
		private readonly AppDbContext _context;

		//constructor de conexao com dbcontext
		public HospedagemBuscaRepository(AppDbContext context)
		{
			_context = context;
		}

		//metodo de busca publica 
		public async Task<(List<HospedagemModel> Hospedagens, int TotalRegistros)> BuscarComFiltrosAsync(FiltroBuscaRequest filtro) 
		{
			var busca = _context.Hospedagens
				.AsNoTracking()
				//.AsSplitQuery()
				.Include(h => h.Fotos)
				.Include(h => h.Avaliacoes)
				.Where(h => h.Status == HospedagemModel.StatusHospedagem.PUBLICADO);

			//filtro cidade
			if (!String.IsNullOrWhiteSpace(filtro.Cidade))
				busca = busca.Where(h => h.Cidade.ToLower().Contains(filtro.Cidade.ToLower()));

			//filtro estado
			if (!String.IsNullOrWhiteSpace(filtro.Estado))
				busca = busca.Where(h => h.Estado.ToLower().Contains(filtro.Estado.ToLower()));

			//filtro preço
			if (filtro.PrecoMinimo.HasValue)
				busca = busca.Where(h => h.PrecoPorNoite >= filtro.PrecoMinimo.Value);

			if(filtro.PrecoMaximo.HasValue)
				busca = busca.Where(h => h.PrecoPorNoite <= filtro.PrecoMaximo.Value);

			//filtro quantidade de hospedes
			if(filtro.CapacidadeHospedes.HasValue) 
				busca = busca.Where(h => h.CapacidadeHospedes >= filtro.CapacidadeHospedes.Value);

			//filtro interseção de datas reservadas/bloqueadas (no momento considerando apenas bloqueios -> ALTERAR DEPOIS PARA CONSIDERAR RESERVAS)
			if(filtro.CheckIn.HasValue && filtro.CheckOut.HasValue)
			{
				var dataInicio = filtro.CheckIn.Value;
				var dataFim = filtro.CheckOut.Value;

				//busca hospedagens que não tenham datas de reserva/bloqueio que sobreponham a data do filtro 
				busca = busca.Where(h => !h.Bloqueios.Any(
					b => b.DataInicio <= dataFim && b.DataFim >= dataInicio //definir regra de interseção correta e ajustar futuramente
					));
			}

			//paginacao
			int totalRegistros = await busca.CountAsync();

			var hospedagens = await busca
				.OrderBy(h => h.PrecoPorNoite)
				.Skip((filtro.Pagina - 1) * filtro.TamanhoPagina)
				.Take(filtro.TamanhoPagina)
				.ToListAsync();

			return (hospedagens, totalRegistros);
		} 

		//metodo de buscar por id
		public async Task<HospedagemModel?> GetHospedagemByIdAsync(int id)
		{
			return await _context.Hospedagens
				.AsNoTracking()
				.Include(h => h.Avaliacoes)
					.ThenInclude(a => a.Hospede)
				.Include(h => h.Fotos)
				.FirstOrDefaultAsync(h => h.Id == id && h.Status == HospedagemModel.StatusHospedagem.PUBLICADO);
		}

		public async Task<List<AvaliacaoModel>> GetUltimasAvaliacoesAsync(int hospedagemId, int quantidade)
		{
			return await _context.Avaliacoes
				.AsNoTracking()
				.Include(a => a.Hospede)
				.Where(a => a.HospedagemId == hospedagemId)
				.OrderByDescending(a => a.CriadoEm)
				.Take(quantidade)
				.ToListAsync();
		}
	}
}
