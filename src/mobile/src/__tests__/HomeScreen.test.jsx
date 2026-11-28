import {PaperProvider} from "react-native-paper";
import {paperTheme} from "../constants/paperTheme";
import {useConexao} from "../hooks/useConexao";
import {useBuscaHospedagens} from "../hooks/useBuscaHospedagens";
import HomeScreen from "../screens/HomeScreen";
import {fireEvent, screen, render} from "@testing-library/react-native";

jest.mock("../hooks/useBuscaHospedagens", () => ({
    useBuscaHospedagens: jest.fn()
}))

jest.mock("../hooks/useConexao", () => ({
    useConexao: jest.fn()
}))

jest.mock("../hooks/useLocalidades", () => ({
    useLocalidades: () => ({
        sugestoes: [],
        buscasRecentes: [],
        carregando: false,
        buscandoGps: false,
        erro: "",
        obterLocalizacaoGps: jest.fn()
    })
}))

jest.mock("@expo/vector-icons", () => ({
    Ionicons: () => null
}))

jest.mock("react-native-paper-dates", () => ({
    pt: {},
    registerTranslation: jest.fn(),
    DatePickerModal: () => null
}))

function renderComTema(ui) {
    return render(<PaperProvider theme={paperTheme}>{ui}</PaperProvider>)
}

describe('HomeScreen', () => {
    beforeEach(() => {
        jest.clearAllMocks()
    })

    it("exibe as hospedagens e navega para pagina de detalhes ao tocar em um card", () => {
        const navigationMock = { navigate: jest.fn() }

        useConexao.mockReturnValue({ estaOnline: true })
        useBuscaHospedagens.mockReturnValue({
            hospedagens: [
                {
                    id: 42,
                    titulo: "Casa na Praia",
                    cidade: "Maceió",
                    estado: "AL",
                    capacidadeHospedes: 4,
                    precoPorNoite: 400,
                    fotos: [],
                }
            ],
            totalRegistros: 1,
            origem: "api",
            avisoOffline: null,
            temMais: false,
            carregando: false,
            carregandoMais: false,
            erro: "",
            carregarMais: jest.fn(),
            recarregar: jest.fn()
        })

        renderComTema(<HomeScreen navigation={navigationMock} />)

        const tituloCard = screen.getByText("Casa na Praia")
        expect(tituloCard).toBeTruthy()

        fireEvent.press(tituloCard)

        expect(navigationMock.navigate).toHaveBeenCalledWith(
            "HospedagemDetalhes",
            {
                hospedagemId: 42,
                periodoSelecionado: {
                    checkIn: "",
                    checkOut: "",
                    capacidadeHospedes: "1"
                }
            }
        )
    })

    it("exibe banner de modo offline quando o dispositivo está sem conexão", () => {
        useConexao.mockReturnValue({ estaOnline: false })
        useBuscaHospedagens.mockReturnValue({
            hospedagens: [
                {
                    id: 42,
                    titulo: "Casa na Praia",
                    cidade: "Maceió",
                    estado: "AL",
                    capacidadeHospedes: 4,
                    precoPorNoite: 400,
                    fotos: []
                }
            ],
            totalRegistros: 1,
            origem: "cache",
            avisoOffline: null,
            temMais: false,
            carregando: false,
            carregandoMais: false,
            erro: "",
            carregarMais: jest.fn(),
            recarregar: jest.fn()
        })

        renderComTema(<HomeScreen navigation={{ navigate: jest.fn() }}/>)

        expect(screen.getByText("Você está offline.")).toBeTruthy()
    })

    it("renderiza uma página com 20 hospedagens em menos de 500ms", () => {
        const lista = Array.from({ length: 20 }, (_, i) => ({
            id: i + 1,
            titulo: `Hospedagem Teste ${i + 1}`,
            cidade: "Belo Horizonte",
            estado: "MG",
            capacidadeHospedes: 4,
            precoPorNoite: 300,
            fotos: []
        }))

        useConexao.mockReturnValue({ estaOnline: true })
        useBuscaHospedagens.mockReturnValue({
            hospedagens: lista,
            totalRegistros: 20,
            origem: "api",
            avisoOffline: null,
            temMais: false,
            carregando: false,
            carregandoMais: false,
            erro: "",
            carregarMais: jest.fn(),
            recarregar: jest.fn()
        })

        const inicioRender = performance.now()
        render(
            <PaperProvider theme={paperTheme}>
                <HomeScreen navigation={{ navigate: jest.fn() }}/>
            </PaperProvider>
        )

        const duracaoRenderMs = performance.now() - inicioRender

        expect(screen.getByText("Hospedagem Teste 1")).toBeTruthy()
        expect(duracaoRenderMs).toBeLessThan(500)
    })
});