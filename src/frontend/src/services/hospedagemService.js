import api from "./api";

// Remover filtros vazios antes da requisição de busca
function limparFiltros(filtros = {}) {
  return Object.fromEntries(
      Object.entries(filtros).filter(
      ([, valor]) => valor !== undefined && valor !== null && valor !== ''
      )
  )
}

// Lista hospedagens com filtros de busca e paginação
export async function listarHospedagens(filtros = {}, options = {}) {
  try {
    const response = await api.get("/hospedagens", {
      params: limparFiltros(filtros),
      signal: options.signal,
    })

    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.mensagem ||
        "Erro ao listar hospedagens",
      { cause: error }
    )
  }
}

// Busca os detalhes públicos de uma hospedagem pelo ID
export async function buscarHospedagemPublica (id, options = {}) {
  try {
    const response = await api.get(`/hospedagens/${id}`, {
      signal: options.signal,
    })

    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.mensagem ||
        "Erro ao buscar hospedagem",
      { cause: error }
    )
  }
}

// Consulta os períodos indisponíveis no calendário
export async function verificarDisponibilidade (
  id,
  periodo = {},
  options = {}
) {
  try {
    const response = await api.get(
      `/hospedagens/${id}/disponibilidade`,
      {
        params: limparFiltros(periodo),
        signal: options.signal,
      }
    )

    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.mensagem ||
        "Erro ao verificar disponibilidade",
      { cause: error }
    )
  }
}

// Consumo de api IBGE localidades
const URL_IBGE = 'https://servicodados.ibge.gov.br/api/v1/localidades'

export async function listarMunicipios({ signal } = {}) {
  const resposta = await fetch(`${URL_IBGE}/municipios?orderBy=nome`, { signal })

  if (!resposta.ok) {
    throw new Error('Não foi possível carregar as localidades.')
  }

  const municipios = await resposta.json()

  return municipios.map((municipio) => ({
    id: municipio.id,
    cidade: municipio.nome,
    estado: municipio.microrregiao?.mesorregiao?.UF?.sigla ?? ''
  }))
}
