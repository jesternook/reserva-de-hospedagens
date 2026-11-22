import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react-native';
import { AuthContext } from '../auth/AuthContext';
import CadastroScreen from '../screens/CadastroScreen';
import * as authService from '../services/authService';
import * as usuarioService from '../services/usuarioService';

jest.mock('../services/authService');
jest.mock('../services/usuarioService');

const renderComAuth = ({ entrar = jest.fn() } = {}) => {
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
      <CadastroScreen navigation={navigation} />
    </AuthContext.Provider>
  );
  return { navigation, entrar };
};

const preencherDados = () => {
  fireEvent.changeText(screen.getByTestId('input-nome'), 'Ana Souza');
  fireEvent.changeText(screen.getByTestId('input-email'), 'ana@exemplo.com');
  fireEvent.changeText(screen.getByTestId('input-senha'), 'segredo123');
  fireEvent.changeText(screen.getByTestId('input-confirmacao-senha'), 'segredo123');
};

describe('CadastroScreen', () => {
  afterEach(() => {
    jest.resetAllMocks();
  });

  it('exige a escolha de um perfil antes de continuar', async () => {
    renderComAuth();

    fireEvent.press(screen.getByTestId('botao-continuar'));

    expect(
      await screen.findByText('Escolha como você quer usar a plataforma.')
    ).toBeOnTheScreen();
  });

  it('avança para a etapa de dados após escolher o perfil', () => {
    renderComAuth();

    fireEvent.press(screen.getByTestId('opcao-PROPRIETARIO'));
    fireEvent.press(screen.getByTestId('botao-continuar'));

    expect(screen.getByText('Cadastro de Proprietário')).toBeOnTheScreen();
    expect(screen.getByTestId('input-nome')).toBeOnTheScreen();
  });

  it('valida os dados antes de enviar o cadastro', async () => {
    renderComAuth();

    fireEvent.press(screen.getByTestId('opcao-HOSPEDE'));
    fireEvent.press(screen.getByTestId('botao-continuar'));
    fireEvent.press(screen.getByTestId('botao-finalizar'));

    expect(await screen.findByText('Informe seu nome.')).toBeOnTheScreen();
    expect(usuarioService.cadastrarUsuario).not.toHaveBeenCalled();
  });

  it('cadastra, autentica e entrega a sessão para entrar()', async () => {
    const resposta = {
      token: 'jwt-abc',
      expiresIn: 3600,
      usuario: { id: 1, nome: 'Ana Souza', perfil: 'HOSPEDE' },
    };
    usuarioService.cadastrarUsuario.mockResolvedValue({ id: 1 });
    authService.login.mockResolvedValue(resposta);
    const { entrar } = renderComAuth();

    fireEvent.press(screen.getByTestId('opcao-HOSPEDE'));
    fireEvent.press(screen.getByTestId('botao-continuar'));
    preencherDados();
    fireEvent.press(screen.getByTestId('botao-finalizar'));

    await waitFor(() => expect(entrar).toHaveBeenCalledWith(resposta));
    expect(usuarioService.cadastrarUsuario).toHaveBeenCalledWith({
      nome: 'Ana Souza',
      email: 'ana@exemplo.com',
      senha: 'segredo123',
      perfil: 'HOSPEDE',
    });
  });

  it('redireciona para o login com aviso quando o login automático falha', async () => {
    usuarioService.cadastrarUsuario.mockResolvedValue({ id: 1 });
    authService.login.mockRejectedValue(new Error('falhou'));
    const { navigation, entrar } = renderComAuth();

    fireEvent.press(screen.getByTestId('opcao-HOSPEDE'));
    fireEvent.press(screen.getByTestId('botao-continuar'));
    preencherDados();
    fireEvent.press(screen.getByTestId('botao-finalizar'));

    await waitFor(() =>
      expect(navigation.navigate).toHaveBeenCalledWith('Login', {
        aviso: 'Conta criada com sucesso. Entre com seu e-mail e senha.',
      })
    );
    expect(entrar).not.toHaveBeenCalled();
  });

  it('marca o campo de e-mail quando o e-mail já está cadastrado', async () => {
    const erroApi = new Error('E-mail já cadastrado.', {
      cause: {
        isAxiosError: true,
        response: { status: 409, data: { erro: 'EMAIL_JA_CADASTRADO', mensagem: 'E-mail já cadastrado.' } },
      },
    });
    usuarioService.cadastrarUsuario.mockRejectedValue(erroApi);
    renderComAuth();

    fireEvent.press(screen.getByTestId('opcao-HOSPEDE'));
    fireEvent.press(screen.getByTestId('botao-continuar'));
    preencherDados();
    fireEvent.press(screen.getByTestId('botao-finalizar'));

    expect(await screen.findByText('E-mail já cadastrado.')).toBeOnTheScreen();
    expect(authService.login).not.toHaveBeenCalled();
  });
});
