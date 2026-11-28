import { validacaoFiltrosHospedagem } from "../utils/validacaoFiltrosHospedagem";
import Da from "react-native-paper-dates/src/translations/da";


describe('validacaoFiltrosHospedagem', () => {
    beforeEach(() => {
        jest.useFakeTimers();
        jest.setSystemTime(new Date(2026, 10, 1 ,12, 0, 0))
    })

    afterEach(() => {
        jest.useRealTimers()
    })

    it('aceita filtros opcionais vazios assumindo 1 hóspede por padrão', () => {
        const resultado = validacaoFiltrosHospedagem({
            checkIn: "",
            checkOut: "",
            capacidadeHospedes: "",
            precoMaximo: "",
        })

        expect(resultado).toEqual({
            valido: true,
            erro: "",
        })
    })

    it('rejeita check-in no passado, check-ou inválido e preço mínimo maior que máximmo', () => {
        const checkInPassado = validacaoFiltrosHospedagem({
            checkIn: "2026-10-31",
            checkOut: "2026-11-05",
        })

        expect(checkInPassado.valido).toBe(false)
        expect(checkInPassado.erro).toBe("O check-in não pode ser anterior à data atual.")

        const checkOutInvalido = validacaoFiltrosHospedagem({
            checkIn: "2026-11-10",
            checkOut: "2026-11-10",
        })

        expect(checkOutInvalido.valido).toBe(false)
        expect(checkOutInvalido.erro).toBe("O check-out deve ser posterior ao check-in.")

        const precoInvertido = validacaoFiltrosHospedagem({
            precoMinimo: 500,
            precoMaximo: 200,
        })

        expect(precoInvertido.valido).toBe(false)
        expect(precoInvertido.erro).toBe("O preço mínimo não pode ser maior que o preço máximo.")
    })
});