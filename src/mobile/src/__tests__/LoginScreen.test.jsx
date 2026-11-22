import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react-native';
import { AuthContext } from '../auth/AuthContext';
import LoginScreen from '../screens/LoginScreen';
import * as authService from '../services/authService';

jest.mock('../services/authService');

const renderComAuth = ({ entrar = jest.fn(), route } = {}) => {
  const navigation = { navigate: jest.fn() };
  const contexto = {
    usuario: null,
    autenticado: false,
    carregando: false,
    entrar,
    sair: jest.fn(),
    atualizarUsuario: jest.fn(),
  };
  render(
    <AuthContext.Provider value={contexto}>
      <LoginScreen navigation={navigation} route={route} />
    </AuthContext.Provider>
  );
  return { navigation, entrar };
};

describe('LoginScreen', () => {
  afterEach(() => {
    jest.resetAllMocks();
  });

  it('renderiza título, campos e link de cadastro', () => {
    renderComAuth();

    expect(
      screen.getByText('Acesse sua conta para reservar ou gerenciar hospedagens.')
    ).toBeOnTheScreen();
    expect(screen.getByTestId('input-email')).toBeOnTheScreen();
    expect(screen.getByTestId('input-senha')).toBeOnTheScreen();
    expect(screen.getByText('Criar conta')).toBeOnTheScreen();
  });

  it('exibe erros de validação sem chamar a API', async () => {
    renderComAuth();

    fireEvent.press(screen.getByTestId('botao-entrar'));

    expect(await screen.findByText('Informe seu e-mail.')).toBeOnTheScreen();
    expect(screen.getByText('Informe a senha.')).toBeOnTheScreen();
    expect(authService.login).not.toHaveBeenCalled();
  });

  it('autentica e entrega a resposta para entrar()', async () => {
    const resposta = {
      token: 'jwt-abc',
      expiresIn: 3600,
      usuario: { id: 1, nome: 'Ana Souza', perfil: 'HOSPEDE' },
    };
    authService.login.mockResolvedValue(resposta);
    const { entrar } = renderComAuth();

    fireEvent.changeText(screen.getByTestId('input-email'), 'ana@exemplo.com');
    fireEvent.changeText(screen.getByTestId('input-senha'), 'segredo123');
    fireEvent.press(screen.getByTestId('botao-entrar'));

    await waitFor(() => expect(entrar).toHaveBeenCalledWith(resposta));
    expect(authService.login).toHaveBeenCalledWith('ana@exemplo.com', 'segredo123');
  });

  it('mostra a mensagem de erro quando o login falha', async () => {
    const erroApi = new Error('Credenciais inválidas.', {
      cause: {
        isAxiosError: true,
        response: { status: 401, data: { erro: 'CREDENCIAIS_INVALIDAS', mensagem: 'Credenciais inválidas.' } },
      },
    });
    authService.login.mockRejectedValue(erroApi);
    const { entrar } = renderComAuth();

    fireEvent.changeText(screen.getByTestId('input-email'), 'ana@exemplo.com');
    fireEvent.changeText(screen.getByTestId('input-senha'), 'errada');
    fireEvent.press(screen.getByTestId('botao-entrar'));

    expect(await screen.findByText('Credenciais inválidas.')).toBeOnTheScreen();
    expect(entrar).not.toHaveBeenCalled();
  });

  it('exibe o aviso recebido por parâmetro de navegação', () => {
    renderComAuth({ route: { params: { aviso: 'Conta criada com sucesso. Entre com seu e-mail e senha.' } } });

    expect(
      screen.getByText('Conta criada com sucesso. Entre com seu e-mail e senha.')
    ).toBeOnTheScreen();
  });

  it('navega para o cadastro ao tocar em "Criar conta"', () => {
    const { navigation } = renderComAuth();

    fireEvent.press(screen.getByText('Criar conta'));

    expect(navigation.navigate).toHaveBeenCalledWith('Cadastro');
  });
});
