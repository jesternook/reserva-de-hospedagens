import * as Location from "expo-location"

const UFS_BRASIL = {
    ACRE: "AC",
    ALAGOAS: "AL",
    AMAPA: "AP",
    AMAZONAS: "AM",
    BAHIA: "BA",
    CEARA: "CE",
    "DISTRITO FEDERAL": "DF",
    "ESPIRITO SANTO": "ES",
    GOIAS: "GO",
    MARANHAO: "MA",
    "MATO GROSSO": "MT",
    "MATO GROSSO DO SUL": "MS",
    "MINAS GERAIS": "MG",
    PARA: "PA",
    PARAIBA: "PB",
    PARANA: "PR",
    PERNAMBUCO: "PE",
    PIAUI: "PI",
    "RIO DE JANEIRO": "RJ",
    "RIO GRANDE DO NORTE": "RN",
    "RIO GRANDE DO SUL": "RS",
    RONDONIA: "RO",
    RORAIMA: "RR",
    "SANTA CATARINA": "SC",
    "SAO PAULO": "SP",
    SERGIPE: "SE",
    TOCANTINS: "TO",
}

function normalizarEstado(valor = "") {
    const limpo = String(valor).trim()
    if (!limpo) return ""
    const maiusculo = limpo.toUpperCase()
    if (/^[A-Z]{2}$/.test(maiusculo)) return maiusculo

    const semAcento = maiusculo.normalize("NFD").replace(/[\u0300-\u036f]/g, "")

    return UFS_BRASIL[semAcento] || ""
}

export async function obterLocalizacaoAtual() {
    const permissao = await Location.requestForegroundPermissionsAsync()
    const concedida = Boolean(permissao?.granted || permissao?.status === "granted")

    if (!concedida) {
        throw {
            tipo: "PERMISSAO_NEGADA",
            mensagem: "Permissão de localização negada pelo usuário."
        }
    }

    try {
        const posicao = await Location.getCurrentPositionAsync({
            accuracy: Location.Accuracy.Balanced
        })

        const { latitude, longitude } = posicao.coords
        const enderecos = await Location.reverseGeocodeAsync({
            latitude,
            longitude
        })

        const primeiro = enderecos?.[0] ?? {}
        const cidade = primeiro.city || primeiro.subregion || ""
        const estado = normalizarEstado(primeiro.region || "")

        return {
            latitude,
            longitude,
            cidade,
            estado,
        }
    } catch {
        throw {
            tipo: "LOCALIZACAO_INDISPONIVEL",
            mensagem: "Não foi possível obter sua localização atual."
        }
    }
}