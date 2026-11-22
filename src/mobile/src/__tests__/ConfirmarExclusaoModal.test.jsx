import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react-native';
import ConfirmarExclusaoModal from '../components/ConfirmarExclusaoModal';
import gestaoHospedagemService from '../services/gestaoHospedagemService';

describe('ConfirmarExclusaoModal Componente', () => {
  const hospedagemMock = {
    id: 101,
    titulo: 'Chalé Teste Exclusão',
  };

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('não deve renderizar nada quando isOpen for false', () => {
    render(
      <ConfirmarExclusaoModal isOpen={false} onClose={jest.fn()} hospedagem={hospedagemMock} />
    );
    expect(screen.toJSON()).toBeNull();
  });

  it('deve exibir mensagem com o título da acomodação ao abrir', () => {
    render(
      <ConfirmarExclusaoModal isOpen={true} onClose={jest.fn()} hospedagem={hospedagemMock} />
    );

    expect(screen.getByText('Desativar Acomodação?')).toBeOnTheScreen();
    expect(screen.getByText(/Chalé Teste Exclusão/i)).toBeOnTheScreen();
  });

  it('deve chamar onClose ao tocar em Cancelar sem acionar o serviço', () => {
    const mockClose = jest.fn();
    const spyExcluir = jest.spyOn(gestaoHospedagemService, 'excluirHospedagem');

    render(
      <ConfirmarExclusaoModal isOpen={true} onClose={mockClose} hospedagem={hospedagemMock} />
    );

    fireEvent.press(screen.getByText('Cancelar'));
    expect(mockClose).toHaveBeenCalledTimes(1);
    expect(spyExcluir).not.toHaveBeenCalled();
  });

  it('deve acionar excluirHospedagem ao confirmar', async () => {
    const mockSucesso = jest.fn();
    const mockClose = jest.fn();
    jest
      .spyOn(gestaoHospedagemService, 'excluirHospedagem')
      .mockResolvedValue({ sucesso: true });

    render(
      <ConfirmarExclusaoModal
        isOpen={true}
        onClose={mockClose}
        hospedagem={hospedagemMock}
        onSucesso={mockSucesso}
      />
    );

    fireEvent.press(screen.getByText('Sim, Desativar'));

    await waitFor(() => {
      expect(mockSucesso).toHaveBeenCalledTimes(1);
      expect(mockClose).toHaveBeenCalledTimes(1);
    });
  });
});
