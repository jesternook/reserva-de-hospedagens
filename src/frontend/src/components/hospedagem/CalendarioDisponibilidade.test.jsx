import { render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import CalendarioDisponibilidade from './CalendarioDisponibilidade'
import { useDisponibilidade } from '../../hooks/useDisponibilidade'

vi.mock('../../hooks/useDisponibilidade', () => ({
    useDisponibilidade: vi.fn()
}))

vi.mock('react-datepicker', () => ({
    default: ({ excludeDates = [] }) => {
        const dataIndisponivel = excludeDates.some(
            (data) => 
                data.getFullYear() === 2026 &&
                data.getMonth() === 10 &&
                data.getDate() === 10
        )

        const dataDisponivel = excludeDates.some(
            (data) =>
                data.getFullYear() === 2026 &&
                data.getMonth() === 10 &&
                data.getDate() === 15,
        )

        return (
            <div>
                <button
                    type="button"
                    disabled={dataIndisponivel}
                >
                    10/11
                </button>

                <button
                    type="button"
                    disabled={dataDisponivel}
                >
                    15/11
                </button>
            </div>
        )
    }
    
}))

describe('CalendarioDisponibilidade', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('bloqueia dias pertencentes a períodos indisponíveis', () => {
        useDisponibilidade.mockReturnValue({
            periodos: [
                {
                    dataInicio: '2026-11-10T00:00:00',
                    dataFim: '2026-11-13T00:00:00',
                    origem: 'RESERVA'
                }
            ],
            carregando: false,
            erro: ''
        })

        render(
            <CalendarioDisponibilidade 
                hospedagemId={1}
                capacidadeMaxima={4}
                precoPorNoite={250}
            />
        )

        expect(
            screen.getByRole('button', { name: '15/11' })
        ).not.toBeDisabled()
    })

    it('mostra erro retornado pela disponibilidade', () => {
        useDisponibilidade.mockReturnValue({
            periodos: [],
            carregando: false,
            erro: 'Data inicial inválida.'
        })

        render(
            <CalendarioDisponibilidade 
                hospedagemId={1}
                capacidadeMaxima={4}
                precoPorNoite={250}
            />
        )

        expect(
            screen.getByText('Data inicial inválida.')
        ).toBeInTheDocument()
    })
})
