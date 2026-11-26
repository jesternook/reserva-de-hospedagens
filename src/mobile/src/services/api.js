import axios from 'axios';
import { Platform } from 'react-native';
import mobileStorage from './storage';

export const CODIGO_NAO_AUTENTICADO = 'NAO_AUTENTICADO';
export const CODIGO_ERRO_DE_REDE = 'ERRO_DE_REDE';
export const CODIGO_ERRO_DESCONHECIDO = 'ERRO_DESCONHECIDO';
export const CODIGO_CANCELADO = 'CANCELADO';
export const CODIGO_SERVIDOR_TEMPORARIO = 'SERVIDOR_TEMPORARIO';
export const CODIGO_TIMEOUT = 'TIMEOUT';

// emulador Android acessa o host via 10.0.2.2; em dispositivo físico use EXPO_PUBLIC_API_URL
const DEV_HOST = Platform.OS === 'android' ? '10.0.2.2' : 'localhost';
export const DEFAULT_API_URL =
  (Platform.OS === 'web' && process.env.EXPO_PUBLIC_API_URL_WEB) ||
  process.env.EXPO_PUBLIC_API_URL ||
  `http://${DEV_HOST}:5000/api/v1`;

const api = axios.create({
  baseURL: DEFAULT_API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor de requisições: anexa o Bearer JWT do proprietário
api.interceptors.request.use(
  async (config) => {
    try {
      const token = await mobileStorage.getItem('auth_token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch {
      // continua sem token
    }
    return config;
  },
  (error) => Promise.reject(error)
);

let tratadorSessaoExpirada = null;

export const definirTratadorSessaoExpirada = (tratador) => {
  tratadorSessaoExpirada = tratador;
};

export const extrairErro = (error) => {
  const origem = error?.cause ?? error;
  const resposta = origem?.response;

  //requisição cancelada
  if (axios.isCancel(origem) || origem?.code === 'ERR_CANCELED') {
    return {
      status: null,
      codigo: CODIGO_CANCELADO,
      mensagem: 'Requisição cancelada.',
      detalhes: {},
    }
  }

  //timeout (servidor demorou)
  if (
      origem?.code === 'ECONNABORTED' ||
      origem?.code === 'ETIMEDOUT' ||
      origem?.message?.toLowerCase().includes('timeout')
  ) {
    return {
      status: null,
      codigo: CODIGO_TIMEOUT,
      mensagem: 'O servidor demorou para responder. Verifique sua conexão e tente novamente.',
      detalhes: {},
    }
  }

  // casos sem resposta do servidor
  if (!resposta) {
    if (axios.isAxiosError(origem)) {
      return {
        status: null,
        codigo: CODIGO_ERRO_DE_REDE,
        mensagem: 'Não foi possível conectar ao servidor. Verifique sua conexão e tente novamente.',
        detalhes: {},
      };
    }
    return {
      status: null,
      codigo: CODIGO_ERRO_DESCONHECIDO,
      mensagem: error?.message || 'Ocorreu um erro inesperado.',
      detalhes: {},
    };
  }

  const ehTemporario = [502, 503, 504].includes(resposta.status)

  const corpo = resposta.data;
  if (corpo && typeof corpo.erro === 'string' && typeof corpo.mensagem === 'string') {
    return {
      status: resposta.status,
      codigo: corpo.erro,
      mensagem: corpo.mensagem,
      detalhes: corpo.detalhes ?? {},
    };
  }

  return {
    status: resposta.status,
    codigo: ehTemporario ? CODIGO_SERVIDOR_TEMPORARIO : CODIGO_ERRO_DESCONHECIDO,
    mensagem: corpo?.mensagem || corpo?.message || `O servidor respondeu com o status ${resposta.status}.`,
    detalhes: corpo?.detalhes ?? {},
  };
};

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const { status, codigo } = extrairErro(error);
    if (status === 401 && codigo === CODIGO_NAO_AUTENTICADO) {
      tratadorSessaoExpirada?.();
    }
    return Promise.reject(error);
  }
);

// Tratamento de erros uniforme
export const extrairMensagemErro = (error) => {
  if (error.response?.data?.errors) {
    return Object.entries(error.response.data.errors)
      .map(([k, v]) => `${k}: ${v}`)
      .join(' | ');
  }
  return (
    error.response?.data?.mensagem ||
    error.response?.data?.message ||
    error.message ||
    'Ocorreu uma falha na comunicação com o servidor.'
  );
};

export default api;
