import api from "../services/api"
import NetInfo from "@react-native-community/netinfo";
import {listarHospedagens} from "../services/hospedagemService";
import {buscaStorage} from "../services/buscaStorage";

jest.mock("../services/api", () => ({
    __esModule: true,
    default: {
        get: jest.fn(),
    },
    extrairErro: jest.fn((err) => ({
        tipo: err?.tipo || "DESCONHECIDO",
        codigo: err?.codigo || "ERRO_DESCONHECIDO",
        status: err?.status ?? null,
        mensagem: err?.mensagem || "Erro inesperado"
    }))
}))

jest.mock("@react-native-community/netinfo", () => ({
    fetch: jest.fn()
}))

jest.mock("../services/buscaStorage.js", () => ({
    buscaStorage: {
        salvarCacheListagem: jest.fn(),
        lerCacheListagem: jest.fn(),
        salvarCacheHospedagem: jest.fn(),
        lerCacheHospedagem: jest.fn()
    }
}))

describe('hospedagemService', () => {
    beforeEach(() => {
        jest.clearAllMocks()
    })

    it("consulta a API removendo filtros vazios e grava a primeira página no cache", async () => {
        NetInfo.fetch.mockResolvedValue({
            isConnected: true,
            isInternetReachable: true,
        })

        const dadosApi = {
            itens: [{ id: 1, titulo: "Casa na Praia "}],
            totalRegistros: 1,
        }
        api.get.mockResolvedValue({ data: dadosApi })

        const resultado = await listarHospedagens({
            cidade: "Belo Horizonte",
            estado: "",
            precoMaximo: "",
            pagina: 1
        })

        expect(api.get).toHaveBeenCalledWith("/hospedagens", {
            params: { cidade: "Belo Horizonte", pagina: 1 },
            signal: undefined
        })
        expect(buscaStorage.salvarCacheListagem).toHaveBeenCalledWith(dadosApi)
        expect(resultado).toEqual({
            response: dadosApi,
            origem: "api",
            avisoOffline: null
        })
    })

    it("retorna a listagem salva no cache quando o dispositivo está offline", async () => {
        NetInfo.fetch.mockResolvedValue({
            isConnected: false,
            isInternetReachable: false
        })

        const dadosCache = {
            itens: [{ id: 2, titulo: "Casa na Serra" }],
            totalRegistros: 1,
        }
        buscaStorage.lerCacheListagem.mockResolvedValue(dadosCache)

        const resultado = await listarHospedagens({ pagina: 1 })

        expect(api.get).not.toHaveBeenCalled()
        expect(buscaStorage.lerCacheListagem).toHaveBeenCalledTimes(1)
        expect(resultado).toEqual({
            response: dadosCache,
            origem: "cache",
            avisoOffline: "Sem conexão no momento."
        })
    })
});