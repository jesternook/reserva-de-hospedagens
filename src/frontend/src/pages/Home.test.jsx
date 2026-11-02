import { screen, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import Home from './Home'
import { renderizar } from '../test/utils'
import { useBuscaHospedagens } from '../hooks/useBuscaHospedagens.js'

vi.mock('../hooks/useBuscaHospedagens.js', () => ({
    useBuscaHospedagens: vi.fn()
}))

vi.mock('../components/busca/FiltrosHospedagem.jsx', () => ({
    default: ({ onBuscar }) =>  (
        <button
            type="button"
            onClick={() => onBuscar({ 
                cidade: 'Belo Horizonte',
                estado: 'MG',
                checkIn: '2026-11-10',
                checkOut: '2026-11-14',
                capacidadeHospedes: 2,
                precoMinimo: 100,
                precoMaximo: 500 
            })}
        >
            Aplicar filtros
        </button>
    )
}))

const hospedagem = {
    id: 7,
    titulo: 'Apartamento Centro',
    cidade: 'Belo Horizonte',
    estado: 'MG',
    capacidadeHospedes: 4,
    precoPorNoite: 250,
    fotoCapa: '/imagens/hospedagem-7.jpg',
}

function configurarBusca(overrides = {}) {
    useBuscaHospedagens.mockReturnValue({
        hospedagens: [hospedagem],
        totalRegistros: 1,
        pagina: 1,
        tamanhoPagina: 10,
        carregando: false,
        erro: '',
        recarregar: vi.fn(),
        ...overrides
    })
}

describe('Home', () => {
    beforeEach(() => {
        localStorage.clear()
        vi.clearAllMocks()
    })

    it('envia os filtros selecionados para a busca', async () => {
        configurarBusca()

        const { usuario } = renderizar(<Home />)

        await usuario.click(
            screen.getByRole('button', {
                name: 'Aplicar filtros',
            })
        )

        await waitFor(() => {
            expect(useBuscaHospedagens).toHaveBeenCalledWith(
                {
                    cidade: 'Belo Horizonte',
                    estado: 'MG',
                    checkIn: '2026-11-10',
                    checkOut: '2026-11-14',
                    capacidadeHospedes: 2,
                    precoMinimo: 100,
                    precoMaximo: 500
                },
                1,  
            )
        })
    })
    
    it('avança para a próxima página', async () => {
        configurarBusca({
            totalRegistros: 21,
            tamanhoPagina: 10,
        })

        const { usuario } = renderizar(<Home />)

        await usuario.click(
            screen.getByRole('button', {
                name: 'Próxima',
            })
        )

        await waitFor(() => {
            expect(useBuscaHospedagens).toHaveBeenCalledWith(
                {},
                2,
            )
        })
    })

    it('reseta a página para 1 quando os filtros mudam', async () => {
        configurarBusca({
            totalRegistros: 21,
            tamanhoPagina: 10,
        })

        const { usuario } = renderizar(<Home />)

        await usuario.click(
            screen.getByRole('button', {
                name: 'Próxima',
            })
        )

        await waitFor(() => {
            expect(useBuscaHospedagens).toHaveBeenCalledWith(
                {},
                2,
            )
        })

        await usuario.click(
            screen.getByRole('button', {
                name: 'Aplicar filtros',
            })
        )

        await waitFor(() => {
            expect(useBuscaHospedagens).toHaveBeenCalledWith(
                expect.objectContaining({
                    cidade: 'Belo Horizonte',
                    estado: 'MG',
                    checkIn: '2026-11-10',
                    checkOut: '2026-11-14',
                }),
                1,  
            )
        })
    })

    it('mostra o estado do carregamento', () => {
        configurarBusca({
            hospedagens: [],
            carregando: true,
        })

        renderizar(<Home />)

        expect(
            screen.getByText('Carregando hospedagens...')
        ).toBeInTheDocument()
    })

    it('mostra o estado de erro', () => {
        configurarBusca({
            hospedagens: [],
            erro: 'Não foi possível carregar as hospedagens.',
        })

        renderizar(<Home />)

        expect(
            screen.getByText('Não foi possível carregar as hospedagens.')
        ).toBeInTheDocument()
    })

    it('mostra o estado vazio', () => {
        configurarBusca({
            hospedagens: [],
            totalRegistros: 0,
        })

        renderizar(<Home />)

        expect(
            screen.getByText('Nenhuma hospedagem encontrada.')
        ).toBeInTheDocument()
    })

    it('exibe o link para os detalhes ao clicar no card', async () => {
        configurarBusca()
        
        const { usuario } = renderizar(<Home />)

        const link = screen.getByRole('link', {
            name: 'Ver hospedagem',
        })

        expect(link).toHaveAttribute('href', `/hospedagens/7`)

        await usuario.click(link)

        expect(
            screen.getByRole('heading', {
                name: 'Encontre sua hospedagem',
            })
        ).toBeInTheDocument()
    })

    it('leva datas e hóspedes selecionados par ao link do card', async () => {
        configurarBusca()

        const { usuario } = renderizar(<Home />)

        await usuario.click(
            screen.getByRole('button', {
                name: 'Aplicar filtros',
            })
        )

        const link = screen.getByRole('link', {
            name: 'Ver hospedagem',
        })

        expect(link).toHaveAttribute('href', `/hospedagens/7?checkIn=2026-11-10&checkOut=2026-11-14&capacidadeHospedes=2`)
    })
})



