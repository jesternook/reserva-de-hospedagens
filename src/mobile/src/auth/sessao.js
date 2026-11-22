import mobileStorage from '../services/storage';

// 'auth_token' é a chave lida pelo interceptor de requisições em services/api.js
export const CHAVE_TOKEN = 'auth_token';
export const CHAVE_USUARIO = 'auth_usuario';

const PERFIS = ['HOSPEDE', 'PROPRIETARIO'];

const usuarioValido = (valor) =>
  typeof valor === 'object' &&
  valor !== null &&
  typeof valor.id === 'number' &&
  typeof valor.nome === 'string' &&
  PERFIS.includes(valor.perfil) &&
  typeof valor.expiraEm === 'number';

export const lerSessao = async (agora = Date.now()) => {
  try {
    const token = await mobileStorage.getItem(CHAVE_TOKEN);
    const bruto = await mobileStorage.getItem(CHAVE_USUARIO);
    if (!token || !bruto) return null;

    const guardado = JSON.parse(bruto);
    if (!usuarioValido(guardado) || guardado.expiraEm <= agora) {
      await limparSessao();
      return null;
    }

    const { expiraEm, ...usuario } = guardado;
    return { token, usuario, expiraEm };
  } catch {
    return null;
  }
};

export const salvarSessao = async ({ token, usuario, expiraEm }) => {
  try {
    await mobileStorage.setItem(CHAVE_TOKEN, token);
    await mobileStorage.setItem(CHAVE_USUARIO, JSON.stringify({ ...usuario, expiraEm }));
  } catch {}
};

export const limparSessao = async () => {
  try {
    await mobileStorage.removeItem(CHAVE_TOKEN);
    await mobileStorage.removeItem(CHAVE_USUARIO);
  } catch {}
};
