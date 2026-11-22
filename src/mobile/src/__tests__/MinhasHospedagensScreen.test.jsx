import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import MinhasHospedagensScreen from '../screens/MinhasHospedagensScreen';
import gestaoHospedagemService, { DADOS_INICIAIS } from '../services/gestaoHospedagemService';

describe('MinhasHospedagensScreen Componente', () => {
  beforeEach(() => {
    jest.spyOn(gestaoHospedagemService, 'listarMinhasPropriedades').mockResolvedValue({
      dados: DADOS_INICIAIS,
      origem: 'servidor',
    });
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('deve renderizar o título da tela e as abas superiores conforme o wireframe', async () => {
    render(
      <MinhasHospedagensScreen onNovaHospedagem={jest.fn()} onEditarHospedagem={jest.fn()} />
    );

    expect(screen.getByText('Minhas hospedagens')).toBeOnTheScreen();
    expect(screen.getByText(/Anúncios/i)).toBeOnTheScreen();
    expect(screen.getByText('Reservas')).toBeOnTheScreen();
    expect(screen.getByText('Avaliações')).toBeOnTheScreen();

    expect(
      await screen.findByText('Chalé Suíço com Vista para a Serra da Moeda')
    ).toBeOnTheScreen();
    expect(screen.getByText('Loft Moderno no Bairro Funcionários')).toBeOnTheScreen();
  });

  it('deve alternar para a aba de Reservas e Avaliações ao tocar', async () => {
    render(
      <MinhasHospedagensScreen onNovaHospedagem={jest.fn()} onEditarHospedagem={jest.fn()} />
    );

    await screen.findByText('Chalé Suíço com Vista para a Serra da Moeda');

    fireEvent.press(screen.getByText('Reservas'));
    expect(screen.getByText('Reservas Recebidas')).toBeOnTheScreen();

    fireEvent.press(screen.getByText('Avaliações'));
    expect(screen.getByText('Avaliações dos Hóspedes')).toBeOnTheScreen();
  });

  it('deve disparar onNovaHospedagem ao tocar no FAB (+)', async () => {
    const mockNova = jest.fn();
    render(
      <MinhasHospedagensScreen onNovaHospedagem={mockNova} onEditarHospedagem={jest.fn()} />
    );

    await screen.findByText('Chalé Suíço com Vista para a Serra da Moeda');

    const fab = screen.getByTestId('fab-nova-hospedagem');
    expect(fab).toBeOnTheScreen();

    fireEvent.press(fab);

    expect(mockNova).toHaveBeenCalledTimes(1);
  });
});
