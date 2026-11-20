import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ConfirmarExclusaoModal from '../components/ConfirmarExclusaoModal';
import gestaoHospedagemService from '../services/gestaoHospedagemService';

describe('ConfirmarExclusaoModal Componente', () => {
  const hospedagemMock = {
    id: 101,
    titulo: 'Chalé Teste Exclusão',
  };

  it('não deve renderizar nada quando isOpen for false', () => {
    const { container } = render(
      <ConfirmarExclusaoModal isOpen={false} onClose={vi.fn()} hospedagem={hospedagemMock} />
    );
    expect(container.firstChild).toBeNull();
  });

  it('deve exibir mensagem com o título da acomodação ao abrir', () => {
    render(
      <ConfirmarExclusaoModal isOpen={true} onClose={vi.fn()} hospedagem={hospedagemMock} />
    );

    expect(screen.getByText('Desativar Acomodação?')).toBeInTheDocument();
    expect(screen.getByText(/Chalé Teste Exclusão/i)).toBeInTheDocument();
  });

  it('deve chamar onClose ao clicar em Cancelar sem acionar o serviço', () => {
    const mockClose = vi.fn();
    const spyExcluir = vi.spyOn(gestaoHospedagemService, 'excluirHospedagem');

    render(
      <ConfirmarExclusaoModal isOpen={true} onClose={mockClose} hospedagem={hospedagemMock} />
    );

    fireEvent.click(screen.getByText('Cancelar'));
    expect(mockClose).toHaveBeenCalledTimes(1);
    expect(spyExcluir).not.toHaveBeenCalled();
  });

  it('deve acionar excluirHospedagem ao confirmar', async () => {
    const mockSucesso = vi.fn();
    const mockClose = vi.fn();
    vi.spyOn(gestaoHospedagemService, 'excluirHospedagem').mockResolvedValue({ sucesso: true });

    render(
      <ConfirmarExclusaoModal
        isOpen={true}
        onClose={mockClose}
        hospedagem={hospedagemMock}
        onSucesso={mockSucesso}
      />
    );

    fireEvent.click(screen.getByText('Sim, Desativar'));

    await waitFor(() => {
      expect(mockSucesso).toHaveBeenCalledTimes(1);
      expect(mockClose).toHaveBeenCalledTimes(1);
    });
  });
});
