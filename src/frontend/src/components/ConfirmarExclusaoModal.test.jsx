import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import ConfirmarExclusaoModal from './ConfirmarExclusaoModal'
import { excluirHospedagem } from '../services/gestaoHospedagemService'

vi.mock('../services/gestaoHospedagemService', () => ({
  excluirHospedagem: vi.fn()
}))

describe('ConfirmarExclusaoModal', () => {
  const hospedagemDeExemplo = {
    id: 101,
    titulo: 'Chalé Suíço com Vista para a Serra'
  }

  const onCloseMock = vi.fn()
  const onSuccessMock = vi.fn()

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('não renderiza o modal se isOpen for falso', () => {
    render(
      <ConfirmarExclusaoModal
        hospedagem={hospedagemDeExemplo}
        isOpen={false}
        onClose={onCloseMock}
        onSuccess={onSuccessMock}
      />
    )

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('não renderiza o modal se hospedagem for nula', () => {
    render(
      <ConfirmarExclusaoModal
        hospedagem={null}
        isOpen={true}
        onClose={onCloseMock}
        onSuccess={onSuccessMock}
      />
    )

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('renderiza o diálogo com o título da acomodação e avisos', () => {
    render(
      <ConfirmarExclusaoModal
        hospedagem={hospedagemDeExemplo}
        isOpen={true}
        onClose={onCloseMock}
        onSuccess={onSuccessMock}
      />
    )

    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.getByText('Excluir Acomodação')).toBeInTheDocument()
    expect(
      screen.getByText(/Tem certeza de que deseja excluir permanentemente o anúncio de/i)
    ).toBeInTheDocument()
    expect(screen.getByText('Chalé Suíço com Vista para a Serra')).toBeInTheDocument()
  })

  it('chama onClose ao clicar no botão Cancelar sem invocar a exclusão', async () => {
    const user = userEvent.setup()
    render(
      <ConfirmarExclusaoModal
        hospedagem={hospedagemDeExemplo}
        isOpen={true}
        onClose={onCloseMock}
        onSuccess={onSuccessMock}
      />
    )

    await user.click(screen.getByRole('button', { name: 'Cancelar' }))

    expect(onCloseMock).toHaveBeenCalledTimes(1)
    expect(excluirHospedagem).not.toHaveBeenCalled()
  })

  it('chama onClose ao clicar no botão Fechar (X)', async () => {
    const user = userEvent.setup()
    render(
      <ConfirmarExclusaoModal
        hospedagem={hospedagemDeExemplo}
        isOpen={true}
        onClose={onCloseMock}
        onSuccess={onSuccessMock}
      />
    )

    await user.click(screen.getByRole('button', { name: 'Fechar' }))

    expect(onCloseMock).toHaveBeenCalledTimes(1)
    expect(excluirHospedagem).not.toHaveBeenCalled()
  })

  it('executa a exclusão com sucesso, notificando o callback onSuccess e fechando o modal', async () => {
    const user = userEvent.setup()
    excluirHospedagem.mockResolvedValueOnce({ success: true })

    render(
      <ConfirmarExclusaoModal
        hospedagem={hospedagemDeExemplo}
        isOpen={true}
        onClose={onCloseMock}
        onSuccess={onSuccessMock}
      />
    )

    const botaoConfirmar = screen.getByRole('button', { name: 'Sim, Excluir Acomodação' })
    await user.click(botaoConfirmar)

    expect(excluirHospedagem).toHaveBeenCalledWith(101)

    await waitFor(() => {
      expect(onSuccessMock).toHaveBeenCalledWith(
        'Acomodação "Chalé Suíço com Vista para a Serra" excluída com sucesso!'
      )
      expect(onCloseMock).toHaveBeenCalledTimes(1)
    })
  })

  it('exibe mensagem de erro na tela quando o serviço de exclusão falha', async () => {
    const user = userEvent.setup()
    excluirHospedagem.mockRejectedValueOnce(
      new Error('A acomodação possui reservas futuras ativas.')
    )

    render(
      <ConfirmarExclusaoModal
        hospedagem={hospedagemDeExemplo}
        isOpen={true}
        onClose={onCloseMock}
        onSuccess={onSuccessMock}
      />
    )

    const botaoConfirmar = screen.getByRole('button', { name: 'Sim, Excluir Acomodação' })
    await user.click(botaoConfirmar)

    expect(excluirHospedagem).toHaveBeenCalledWith(101)

    const alerta = await screen.findByRole('alert')
    expect(alerta).toHaveTextContent('A acomodação possui reservas futuras ativas.')
    expect(onSuccessMock).not.toHaveBeenCalled()
    expect(onCloseMock).not.toHaveBeenCalled()
  })
})
