import axios from "axios";

export const CODIGO_NAO_AUTENTICADO = "NAO_AUTENTICADO";
export const CODIGO_ERRO_DE_REDE = "ERRO_DE_REDE";
export const CODIGO_ERRO_DESCONHECIDO = "ERRO_DESCONHECIDO";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8080/api/v1",
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

let tratadorSessaoExpirada = null;

export const definirTratadorSessaoExpirada = (tratador) => {
  tratadorSessaoExpirada = tratador;
};

export const extrairErro = (error) => {
  const origem = error?.cause ?? error;
  const resposta = origem?.response;

  if (!resposta) {
    if (axios.isAxiosError(origem)) {
      return {
        status: null,
        codigo: CODIGO_ERRO_DE_REDE,
        mensagem: "Não foi possível conectar ao servidor. Verifique sua conexão e tente novamente.",
        detalhes: {},
      };
    }
    return {
      status: null,
      codigo: CODIGO_ERRO_DESCONHECIDO,
      mensagem: error?.message || "Ocorreu um erro inesperado.",
      detalhes: {},
    };
  }

  const corpo = resposta.data;
  if (corpo && typeof corpo.erro === "string" && typeof corpo.mensagem === "string") {
    return {
      status: resposta.status,
      codigo: corpo.erro,
      mensagem: corpo.mensagem,
      detalhes: corpo.detalhes ?? {},
    };
  }

  return {
    status: resposta.status,
    codigo: CODIGO_ERRO_DESCONHECIDO,
    mensagem: `O servidor respondeu com o status ${resposta.status}.`,
    detalhes: {},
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

export default api;
