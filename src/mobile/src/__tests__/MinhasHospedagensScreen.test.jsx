import React from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import MinhasHospedagensScreen from '../screens/MinhasHospedagensScreen';
import gestaoHospedagemService, { DADOS_INICIAIS } from '../services/gestaoHospedagemService';

describe('MinhasHospedagensScreen Componente', () => {
  beforeEach(() => {
    vi.spyOn(gestaoHospedagemService, 'listarMinhasPropriedades').mockResolvedValue({
      dados: DADOS_INICIAIS,
      origem: 'servidor',
    });
  });

  it('deve renderizar o título da tela e as abas superiores conforme o wireframe', async () => {
    await act(async () => {
      render(<MinhasHospedagensScreen onNovaHospedagem={vi.fn()} onEditarHospedagem={vi.fn()} />);
    });

    expect(screen.getByText('Minhas hospedagens')).toBeInTheDocument();
    expect(screen.getByText(/Anúncios/i)).toBeInTheDocument();
    expect(screen.getByText('Reservas')).toBeInTheDocument();
    expect(screen.getByText('Avaliações')).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText('Chalé Suíço com Vista para a Serra da Moeda')).toBeInTheDocument();
      expect(screen.getByText('Loft Moderno no Bairro Funcionários')).toBeInTheDocument();
    });
  });

  it('deve alternar para a aba de Reservas e Avaliações ao clicar', async () => {
    await act(async () => {
      render(<MinhasHospedagensScreen onNovaHospedagem={vi.fn()} onEditarHospedagem={vi.fn()} />);
    });

    await act(async () => {
      fireEvent.click(screen.getByText('Reservas'));
    });
    expect(screen.getByText('Reservas Recebidas')).toBeInTheDocument();

    await act(async () => {
      fireEvent.click(screen.getByText('Avaliações'));
    });
    expect(screen.getByText('Avaliações dos Hóspedes')).toBeInTheDocument();
  });

  it('deve disparar onNovaHospedagem ao clicar no FAB (+)', async () => {
    const mockNova = vi.fn();
    await act(async () => {
      render(<MinhasHospedagensScreen onNovaHospedagem={mockNova} onEditarHospedagem={vi.fn()} />);
    });

    const fab = screen.getByTestId('fab-nova-hospedagem');
    expect(fab).toBeInTheDocument();

    await act(async () => {
      fireEvent.click(fab);
    });

    expect(mockNova).toHaveBeenCalledTimes(1);
  });
});
