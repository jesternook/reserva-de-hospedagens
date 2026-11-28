import {listarHospedagens} from "../services/hospedagemService";
import api from "../services/api";
import NetInfo from "@react-native-community/netinfo";

jest.mock("@react-native-community/netinfo", () => ({
    fetch: jest.fn()
}))

jest.mock("@react-native-async-storage/async-storage", () => {
    const memoria = new Map()
    return {
        __esModule: true,
        default: {
            getItem: jest.fn(async (chave) => memoria.has(chave) ? memoria.get(chave) : null),
            setItem: jest.fn(async (chave, valor) => {
                memoria.set(chave, valor)
            }),
            removeItem: jest.fn(async (chave) => {
                memoria.delete(chave)
            })
        }
    }
})

const SLA_API_MS = 500
const SLA_CHACHE_MS = 100
const URL_API_LOCAL = "http://localhost:8080/api/v1"

describe("hospedagemBuscaLatencia", () => {
    beforeAll(async () => {
        api.defaults.baseURL = URL_API_LOCAL
    })

    beforeEach(() => {
        jest.clearAllMocks()
        NetInfo.fetch.mockResolvedValue({
            isConnected: true,
            isInternetReachable: true,
        })
    })

    it("mede o tempo de resposta da busca inicial sem filtros (API + gravação de cache)", async () => {
        const inicio = performance.now()
        const resultado = await listarHospedagens({ pagina: 1})
        const duracaoMs = performance.now() - inicio

        console.log(`[Latência - Busca inicial] ${duracaoMs.toFixed(2)} ms | Origem: ${resultado.origem}`)

        expect(resultado.origem).toBe("api")
        expect(resultado.response).toBeDefined()
        expect(duracaoMs).toBeLessThan(SLA_API_MS)
    })

    it("mede o tempo de resposta de busca com filtros combinados", async () => {
        const inicio = performance.now()
        const resultado = await listarHospedagens({
            cidade: "Maceió",
            estado: "AL",
            capacidadeHospedes: 2,
            precoMaximo: 500,
            pagina: 1
        })
        const duracaoMs = performance.now() - inicio

        console.log(`[Latência - Busca filtrada] ${duracaoMs.toFixed(2)} ms | Origem: ${resultado.origem}`)

        expect(resultado.origem).toBe("api")
        expect(resultado.response).toBeDefined()
        expect(duracaoMs).toBeLessThan(SLA_API_MS)
    })

    it("mede o tempo de recuperação via cache local em modo offline", async () => {
        await listarHospedagens({ pagina: 1 })

        NetInfo.fetch.mockResolvedValue({
            isConnected: false,
            isInternetReachable: false,
        })

        const inicio = performance.now()
        const resultado = await listarHospedagens({ pagina: 1 })
        const duracaoMs = performance.now() - inicio

        console.log(`[Latência - Fallback Offline] ${duracaoMs.toFixed(2)} ms | Origem: ${resultado.origem}`)

        expect(resultado.origem).toBe("cache")
        expect(resultado.response).toBeDefined()
        expect(duracaoMs).toBeLessThan(SLA_CHACHE_MS)
    })
})

