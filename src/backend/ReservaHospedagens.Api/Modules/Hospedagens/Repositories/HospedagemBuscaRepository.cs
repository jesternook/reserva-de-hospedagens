using Microsoft.EntityFrameworkCore;
using ReservaHospedagens.Api.Common.Disponibilidade;
using ReservaHospedagens.Api.Data;
using ReservaHospedagens.Api.Modules.Avaliacoes.Models;
using ReservaHospedagens.Api.Modules.Hospedagens.Models;
using ReservaHospedagens.Api.Modules.Hospedagens.Schemas;

namespace ReservaHospedagens.Api.Modules.Hospedagens.Repositories
{
	public class HospedagemBuscaRepository : IHospedagemBuscaRepository
	{
		private readonly AppDbContext _context;
		private readonly IReservaDisponibilidadeProvider _reservaProvider;

		//constructor de conexao com dbcontext
		public HospedagemBuscaRepository(AppDbContext context, IReservaDisponibilidadeProvider reservaProvider)
		{
			_context = context;
			_reservaProvider = reservaProvider;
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

			//filtro de período: exclui hospedagens com bloqueio ou reserva CONFIRMADA que cruze [checkIn, checkOut)
			if(filtro.CheckIn.HasValue && filtro.CheckOut.HasValue)
			{
				var dataInicio = filtro.CheckIn.Value.Date;
				var dataFim = filtro.CheckOut.Value.Date;

				//sobreposição semiaberta: o dia de check-out fica livre para nova entrada
				busca = busca.Where(h => !h.Bloqueios.Any(
					b => b.DataInicio < dataFim && b.DataFim > dataInicio
					));

				var comReserva = _reservaProvider.HospedagensComReservaNoPeriodo(dataInicio, dataFim);
				busca = busca.Where(h => !comReserva.Contains(h.Id));
			}

			//paginacao
			int totalRegistros = await busca.CountAsync();

			var hospedagens = await busca
				.OrderBy(h => (double)h.PrecoPorNoite)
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
