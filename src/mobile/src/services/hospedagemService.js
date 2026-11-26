import api, { extrairErro } from "./api";
import NetInfo from "@react-native-community/netinfo";
import { buscaStorage } from "./buscaStorage.js";

const TIPOS_RECUPERAVEIS = ['REDE', 'TIMEOUT', 'SERVIDOR_TEMPORARIO']
const CACHE_PREFIXO = "@ReservaHospedagens:busca"
const CACHE_TTL_MS = 1000 * 60 * 30 // 30 minutos
const MAX_TENTATIVAS = 2
const URL_IBGE = 'https://servicodados.ibge.gov.br/api/v1/localidades'

const aguardar = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

// Remover filtros vazios antes da requisição de busca
function limparFiltros(filtros = {}) {
    return Object.fromEntries(
        Object.entries(filtros).filter(
            ([, valor]) => valor !== undefined && valor !== null && valor !== ''
        )
    )
}

function normalizarErro(err) {
    if (err?.tipo && err?.mensagem) return err

    const extraido = extrairErro(err)
    return {
        tipo: extraido?.tipo || (extraido?.codigo === 'ERRO_DE_REDE' ? 'REDE' : 'DESCONHECIDO'),
        codigo: extraido?.codigo || 'ERRO_DESCONHECIDO',
        status: extraido?.status ?? null,
        mensagem: extraido?.mensagem || err?.message || 'Erro inesperado ao comunicar com o servidor.',
    }
}

// Executar get à API, verificando conexão da rede antes
async function executarGet(url, {params, signal, maxRetentativas = 2} = {}) {
    const estadoRede = await NetInfo.fetch()

    if (estadoRede.isConnected === false || estadoRede.isInternetReachable === false) {
        throw {
            tipo: 'REDE',
            codigo: 'ERRO_DE_REDE',
            status: null,
            mensagem: 'Dispositivo sem conexão com a internet.'
        }
    }

    let ultimoErro;

    for (let tentativa = 0; tentativa <= maxRetentativas; tentativa++) {
        if (signal?.aborted) {
            throw ultimoErro ?? { tipo: "CANCELADO", mensagem: "Requisição cancelada." }
        }

        try {
            const response = await api.get(url, { params, signal })
            return response.data
        } catch (erro) {
            const erroClassificado = normalizarErro(erro)
            ultimoErro = erroClassificado

            const deveTentarNovamente =
                !signal?.aborted &&
                tentativa < maxRetentativas &&
                TIPOS_RECUPERAVEIS.includes(erroClassificado.tipo)

            if (!deveTentarNovamente) {
                throw erroClassificado
            }

            const atrasoMs = 400 * Math.pow(2, tentativa)
            await aguardar(atrasoMs)
        }
    }
    throw ultimoErro
}

// Lista hospedagens com filtros de busca e paginação
export async function listarHospedagens(filtros = {}, options = {}) {
    const ehPrimeiraPagina = !filtros.pagina || Number(filtros.pagina) === 1

    try {
        const response = await executarGet("/hospedagens", {
            params: limparFiltros(filtros),
            signal: options.signal,
        })

        if (ehPrimeiraPagina) {
            await buscaStorage.salvarCacheListagem(response)
        }

        return {
            response,
            origem: 'api',
            avisoOffline: null,
        }
    } catch (erro) {
        const erroNorm = normalizarErro(erro)

        if (erroNorm.tipo === 'CANCELADO') throw erroNorm

        if (ehPrimeiraPagina && TIPOS_RECUPERAVEIS.includes(erroNorm.tipo)) {
            const cache = await buscaStorage.lerCacheListagem()

            if (cache) {
                return {
                    response: cache,
                    origem: 'cache',
                    avisoOffline: 'Sem conexão no momento.',
                }
            }
        }
        throw erroNorm
    }
}

// Busca os detalhes públicos de uma hospedagem pelo ID
export async function buscarHospedagemPublica (id, options = {}) {
    try {
        const response = await executarGet(`/hospedagens/${id}`, {
            signal: options.signal,
        })

        await buscaStorage.salvarCacheHospedagem(id, response)

        return {
            response,
            origem: 'api',
            avisoOffline: null,
        }
    } catch (erro) {
        const erroNorm = normalizarErro(erro)
        if (erroNorm.tipo === 'CANCELADO') throw erroNorm

        if (TIPOS_RECUPERAVEIS.includes(erroNorm.tipo)) {
            const cache = await buscaStorage.lerCacheHospedagem(id)
            if (cache) {
                return {
                    response: cache,
                    origem: 'cache',
                    avisoOffline: 'Sem conexão no momento.'
                }
            }
        }

        throw erroNorm
    }
}

// Consulta os períodos indisponíveis no calendário
export async function verificarDisponibilidade (
    id,
    periodo = {},
    options = {}
) {
    try {
        const response = await executarGet(
            `/hospedagens/${id}/disponibilidade`,
            {
                params: limparFiltros(periodo),
                signal: options.signal,
            }
        )

        return {
            response,
            origem: 'api',
            avisoOffline: null,
        }
    } catch (error) {
        throw normalizarErro(error)
    }
}

// Consumo de api IBGE localidades

export async function listarMunicipios({ signal } = {}) {
    const estadoRede = await NetInfo.fetch()
    if (estadoRede.isConnected === false || estadoRede.isInternetReachable === false) {
        throw new Error(
            "Sem conexão com a internet."
        )
    }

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
