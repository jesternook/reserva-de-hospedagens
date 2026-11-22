import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  CHAVE_TOKEN,
  CHAVE_USUARIO,
  lerSessao,
  limparSessao,
  salvarSessao,
} from '../auth/sessao';

const USUARIO = { id: 1, nome: 'Ana Souza', email: 'ana@exemplo.com', perfil: 'HOSPEDE' };

describe('sessao (armazenamento local)', () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  it('salva e restaura uma sessão válida', async () => {
    const expiraEm = Date.now() + 60_000;
    await salvarSessao({ token: 'jwt-abc', usuario: USUARIO, expiraEm });

    const sessao = await lerSessao();

    expect(sessao).toEqual({ token: 'jwt-abc', usuario: USUARIO, expiraEm });
  });

  it('retorna null quando não há sessão guardada', async () => {
    expect(await lerSessao()).toBeNull();
  });

  it('descarta e limpa a sessão expirada', async () => {
    const agora = Date.now();
    await salvarSessao({ token: 'jwt-abc', usuario: USUARIO, expiraEm: agora - 1 });

    expect(await lerSessao(agora)).toBeNull();
    expect(await AsyncStorage.getItem(CHAVE_TOKEN)).toBeNull();
    expect(await AsyncStorage.getItem(CHAVE_USUARIO)).toBeNull();
  });

  it('descarta sessão com usuário inválido', async () => {
    await AsyncStorage.setItem(CHAVE_TOKEN, 'jwt-abc');
    await AsyncStorage.setItem(
      CHAVE_USUARIO,
      JSON.stringify({ id: 'x', perfil: 'ADMIN', expiraEm: Date.now() + 60_000 })
    );

    expect(await lerSessao()).toBeNull();
  });

  it('limparSessao remove token e usuário', async () => {
    await salvarSessao({ token: 'jwt-abc', usuario: USUARIO, expiraEm: Date.now() + 60_000 });

    await limparSessao();

    expect(await AsyncStorage.getItem(CHAVE_TOKEN)).toBeNull();
    expect(await AsyncStorage.getItem(CHAVE_USUARIO)).toBeNull();
  });
});
