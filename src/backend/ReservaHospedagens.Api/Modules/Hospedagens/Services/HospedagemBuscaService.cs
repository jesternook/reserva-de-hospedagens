using ReservaHospedagens.Api.Common;
using ReservaHospedagens.Api.Modules.Hospedagens.Repositories;
using ReservaHospedagens.Api.Modules.Hospedagens.Schemas;

namespace ReservaHospedagens.Api.Modules.Hospedagens.Services
{
	public class HospedagemBuscaService : IHospedagemBuscaService
	{
		private readonly IHospedagemBuscaRepository _repository;

		//constructor de conexao com o repository 
		public HospedagemBuscaService(IHospedagemBuscaRepository repository)
		{
			_repository = repository;
		}


		//chamada de metodos do repository e montagem de resposta com dto

		//busca de hospedagens (listagem) 
		public async Task<(List<HospedagemBuscaResponse> Hospedagens, int TotalRegistros)> BuscaAsync(FiltroBuscaRequest filtro)
		{
			var hoje = DateTime.UtcNow.Date;

			//verificar validade da data de checkin e checkout do filtro

			if (filtro.CheckIn.HasValue && !filtro.CheckOut.HasValue)
			{
				filtro.CheckOut = filtro.CheckIn.Value.Date.AddDays(1);
			} 
			else if (!filtro.CheckIn.HasValue && filtro.CheckOut.HasValue)
			{
				filtro.CheckIn = hoje;
			}

			if (filtro.CheckIn.HasValue && filtro.CheckOut.HasValue)
			{
				if (filtro.CheckIn.Value.Date < hoje)
				{
					throw new ApiException(
						StatusCodes.Status400BadRequest,
						"REGRA_DE_NEGOCIO",
						"Data de check-in inválida."
						);
				}

				if (filtro.CheckOut.Value.Date <= filtro.CheckIn.Value.Date)
				{
					throw new ApiException(
						StatusCodes.Status400BadRequest,
						"REGRA_DE_NEGOCIO",
						"Data de check-out inválida."
						);
				}
			}

			//verificar validade do preço minimo
			if (filtro.PrecoMinimo.HasValue && filtro.PrecoMaximo.HasValue && filtro.PrecoMinimo > filtro.PrecoMaximo)
			{
				throw new ApiException(
					StatusCodes.Status400BadRequest,
					"REGRA_DE_NEGOCIO",
					"Preço minimo inválido."
					);
			}

			var (hospedagens, totalRegistros) = await _repository.BuscarComFiltrosAsync(filtro);

			var dtoHospedagens = hospedagens.Select(h => new HospedagemBuscaResponse
			{
				Id = h.Id,
				Titulo = h.Titulo,
				Cidade = h.Cidade,
				Estado = h.Estado,
				PrecoPorNoite = h.PrecoPorNoite,
				CapacidadeHospedes = h.CapacidadeHospedes,
				FotoCapa = h.FotoCapa,
				MediaAvaliacao = h.Avaliacoes.Any() ? Math.Round(h.Avaliacoes.Average(a => a.Nota), 1) : 0,
				TotalAvaliacoes = h.Avaliacoes.Count()
			}).ToList();

			return (dtoHospedagens, totalRegistros);
		}

		//busca de hospedagem por id (detalhes)
		public async Task<HospedagemDetalhesPublicoResponse?> GetHospedagemByIdAsync(int id)
		{
			var h = await _repository.GetHospedagemByIdAsync(id);
			if (h == null) return null;

			var ultimasAvaliacoes = await _repository.GetUltimasAvaliacoesAsync(id, 5);

			return new HospedagemDetalhesPublicoResponse
			{
				Id = h.Id,
				Titulo = h.Titulo,
				Descricao = h.Descricao,
				Cidade = h.Cidade,
				Estado = h.Estado,
				PrecoPorNoite = h.PrecoPorNoite,
				CapacidadeHospedes = h.CapacidadeHospedes,
				FotoCapa = h.FotoCapa,
				Fotos = h.Fotos.Select(f => f.Url).ToList(),
				MediaAvaliacao = h.Avaliacoes.Any() ? Math.Round(h.Avaliacoes.Average(a => a.Nota), 1) : 0,
				TotalAvaliacoes = h.Avaliacoes.Count(),
				Avaliacoes = ultimasAvaliacoes.Select(a => new AvaliacaoResumoResponse
				{
					Nota = a.Nota,
					Comentario = a.Comentario,
					NomeHospede = a.Hospede?.Nome ?? "Usuário",
					CriadoEm = a.CriadoEm
				}).ToList()
			};
		}
	}
}
