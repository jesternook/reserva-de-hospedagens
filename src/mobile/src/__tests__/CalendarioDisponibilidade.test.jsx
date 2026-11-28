import React from "react";
import {PaperProvider} from "react-native-paper";
import { render, screen } from "@testing-library/react-native"
import {paperTheme} from "../constants/paperTheme";
import {useDisponibilidade} from "../hooks/useDisponibilidade";
import CalendarioDisponibilidade from "../components/hospedagem/CalendarioDisponibilidade";

jest.mock("../hooks/useDisponibilidade", () => ({
    useDisponibilidade: jest.fn()
}))

jest.mock("@expo/vector-icons", () => ({
    Ionicons: () => null
}))

jest.mock("react-native-paper-dates", () => {
    const React = require("react")
    const { Text, View } = require('react-native')

    return  {
        pt: {},
        registerTranslations: jest.fn(),
        DatePickerModal: ({ validRange }) => {
            const desabilitadas = validRange?.disabledDates ?? []

            const contemDia = (dia) => desabilitadas.some(
                (d) =>
                    d.getFullYear() === 2026 &&
                    d.getMonth() === 10 &&
                    d.getDate() === dia
            )

            return (
                <View>
                    <Text>
                        {contemDia(10) ? "10/11 bloqueado" : "10/11 livre"}
                    </Text>
                    <Text>
                        {contemDia(13) ? "13/11 bloqueado" : "13/11 livre"}
                    </Text>
                    <Text>
                        {contemDia(15) ? "15/11 bloqueado" : "15/11 livre"}
                    </Text>
                </View>
            )
        }
    }
})

function renderComTema(ui) {
    return render(<PaperProvider theme={paperTheme}>{ui}</PaperProvider>)
}

describe('CalendarioDisponibilidades', () => {
    beforeEach(() => {
        jest.clearAllMocks()
        jest.useFakeTimers()
        jest.setSystemTime(new Date(2026, 10, 1, 12, 0, 0))
    })

    afterEach(() => {
        jest.useRealTimers()
    })

    it("bloqueia dias pertencentes a períodos indisponíveis e libera o dia de check-out", () => {
        useDisponibilidade.mockReturnValue({
            periodos: [
                {
                    dataInicio: "2026-11-10T00:00:00",
                    dataFim: "2026-11-13T00:00:00",
                    origem: "RESERVA",
                }
            ],
            carregando: false,
            erro: ""
        })

        renderComTema(
            <CalendarioDisponibilidade
                hospedagemId={1}
                capacidadeMaxima={4}
                precoPorNoite={250}
            />
        )

        expect(screen.getByText("10/11 bloqueado")).toBeTruthy()
        expect(screen.getByText("13/11 livre")).toBeTruthy()
        expect(screen.getByText("15/11 livre")).toBeTruthy()
    })

    it("mostra erro retornado pela consulta de disponibilidade", () => {
        useDisponibilidade.mockReturnValue({
            periodos: [],
            carregando: false,
            erro: "Data inicial inválida."
        })

        renderComTema(
            <CalendarioDisponibilidade
                hospedagemId={1}
                capacidadeMaxima={4}
                precoPorNoite={250}
            />
        )

        expect(screen.getByText("Data inicial inválida.")).toBeTruthy()
    })
})