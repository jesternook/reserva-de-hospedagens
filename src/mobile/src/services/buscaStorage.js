import AsyncStorage from "@react-native-async-storage/async-storage";

const CHAVES = {
    ULTIMOS_FILTROS: '@ReservaHospedagens:ultimosFiltros',
    BUSCAS_RECENTES: '@ReservaHospedagens:buscasRecentes',
    CACHE_LISTAGEM: '@ReservaHospedagens:cacheListagem',
    CACHE_HOSPEDAGEM_PREFIXO: '@ReservaHospedagens:hospedagem',
}

const MAX_BUSCAS_RECENTES = 5

//le e converte o json do asyncstorage

async function lerJson(chave, valorPadrao) {
    try {
        const bruto = await AsyncStorage.getItem(chave)
        if (!bruto) return valorPadrao
        return JSON.parse(bruto)
    } catch {
        await AsyncStorage.removeItem(chave).catch(() => {})
        return valorPadrao
    }
}

async function salvarJson(chave, valor) {
    try {
        await AsyncStorage.setItem(chave, JSON.stringify(valor))
    } catch (erro) {
        console.warn(`Falha ao salvar ${chave} no AsyncStorage`, erro)
    }
}

//
export const buscaStorage = {

    //ultimos filtros aplicados
    async salvarUltimosFiltros(filtros) {
        await salvarJson(CHAVES.ULTIMOS_FILTROS, filtros)
    },

    async lerUltimosFiltros() {
        return lerJson(CHAVES.ULTIMOS_FILTROS, null);
    },

    //historico de cidades buscadas recentes
    async registrarBuscaRecente(local) {
        const localLimpo = local?.trim()
        if (!localLimpo) return

        const atuais = await lerJson(CHAVES.BUSCAS_RECENTES, [])
        const locaisSemDuplicata = atuais.filter(
            (item) => item.toLowerCase() !== localLimpo.toLowerCase()
        )
        const atualizada = [localLimpo, ...locaisSemDuplicata].slice(0, MAX_BUSCAS_RECENTES)

        await salvarJson(CHAVES.BUSCAS_RECENTES, atualizada)
    },

    async lerBuscasRecentes() {
        return lerJson(CHAVES.BUSCAS_RECENTES, [])
    },

    // cache da ultima listagem carregada
    async salvarCacheListagem(respostaPaginada) {
        await salvarJson(CHAVES.CACHE_LISTAGEM, {
            salvoEm: new Date().toISOString(),
            dados: respostaPaginada,
        })
    },

    async lerCacheListagem() {
        const registro = await lerJson(CHAVES.CACHE_LISTAGEM, null)
        return registro?.dados || null
    },

    //cache detalhes hospedagens ja visitadas
    async salvarCacheHospedagem(id, dadosHospedagem) {
        if (!id) return
        await salvarJson(`${CHAVES.CACHE_HOSPEDAGEM_PREFIXO}${id}`, {
            salvoEm: new Date().toISOString(),
            dados: dadosHospedagem,
        })
    },

    async lerCacheHospedagem(id) {
        if (!id) return null
        const registro = await lerJson(`${CHAVES.CACHE_HOSPEDAGEM_PREFIXO}${id}`, null)
        return registro?.dados || null
    }
}