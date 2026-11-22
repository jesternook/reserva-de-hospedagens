import axios from 'axios';
import { Platform } from 'react-native';
import mobileStorage from './storage';

// emulador Android acessa o host via 10.0.2.2; em dispositivo físico use EXPO_PUBLIC_API_URL
const DEV_HOST = Platform.OS === 'android' ? '10.0.2.2' : 'localhost';
export const DEFAULT_API_URL =
  process.env.EXPO_PUBLIC_API_URL || `http://${DEV_HOST}:5000/api/v1`;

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
