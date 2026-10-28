import axios from "axios";
import { afterEach, describe, expect, it, vi } from "vitest";
import api, { CODIGO_ERRO_DE_REDE, CODIGO_ERRO_DESCONHECIDO, definirTratadorSessaoExpirada, extrairErro } from "./api";

const respostaDaApi = (status, data) => ({ status, data, statusText: "", headers: {}, config: {} });

const simularApi = (status, data) => {
  api.defaults.adapter = (config) => {
    if (status < 400) return Promise.resolve({ ...respostaDaApi(status, data), config });
    return Promise.reject(new axios.AxiosError("Erro HTTP", "ERR_BAD_REQUEST", config, null, { ...respostaDaApi(status, data), config }));
  };
};

describe("extrairErro", () => {
  it("lê o envelope de erro da API a partir do AxiosError", () => {
    const erro = { response: { status: 409, data: { erro: "EMAIL_JA_CADASTRADO", mensagem: "E-mail em uso." } } };
    expect(extrairErro(erro)).toEqual({ status: 409, codigo: "EMAIL_JA_CADASTRADO", mensagem: "E-mail em uso.", detalhes: {} });
  });

  it("desembrulha o Error com cause lançado pelos serviços", () => {
    const erro = new Error("E-mail em uso.", {
      cause: { response: { status: 400, data: { erro: "DADOS_INVALIDOS", mensagem: "Campos inválidos.", detalhes: { email: ["x"] } } } },
    });
    expect(extrairErro(erro)).toEqual({ status: 400, codigo: "DADOS_INVALIDOS", mensagem: "Campos inválidos.", detalhes: { email: ["x"] } });
  });

  it("classifica falha sem resposta como erro de rede", () => {
    const erro = new axios.AxiosError("Network Error", "ERR_NETWORK");
    expect(extrairErro(erro).codigo).toBe(CODIGO_ERRO_DE_REDE);
  });

  it("usa a mensagem do Error quando não há resposta nem AxiosError", () => {
    expect(extrairErro(new Error("falhou"))).toMatchObject({ codigo: CODIGO_ERRO_DESCONHECIDO, mensagem: "falhou" });
  });

  it("gera mensagem genérica quando a resposta não segue o envelope", () => {
    const erro = { response: { status: 502, data: "Bad Gateway" } };
    expect(extrairErro(erro)).toMatchObject({ status: 502, codigo: CODIGO_ERRO_DESCONHECIDO, mensagem: "O servidor respondeu com o status 502." });
  });
});

describe("interceptors", () => {
  const adaptadorOriginal = api.defaults.adapter;

  afterEach(() => {
    api.defaults.adapter = adaptadorOriginal;
    definirTratadorSessaoExpirada(null);
  });

  it("injeta o token do localStorage no cabeçalho Authorization", async () => {
    localStorage.setItem("token", "abc123");
    let configEnviada;
    api.defaults.adapter = (config) => {
      configEnviada = config;
      return Promise.resolve({ ...respostaDaApi(200, {}), config });
    };

    await api.get("/usuarios/1");

    expect(configEnviada.headers.Authorization).toBe("Bearer abc123");
  });

  it("não envia Authorization sem token", async () => {
    let configEnviada;
    api.defaults.adapter = (config) => {
      configEnviada = config;
      return Promise.resolve({ ...respostaDaApi(200, {}), config });
    };

    await api.get("/hospedagens");

    expect(configEnviada.headers.Authorization).toBeUndefined();
  });

  it("avisa o tratador quando a API responde 401 NAO_AUTENTICADO", async () => {
    const tratador = vi.fn();
    definirTratadorSessaoExpirada(tratador);
    simularApi(401, { erro: "NAO_AUTENTICADO", mensagem: "Token expirado." });

    await expect(api.get("/usuarios/1")).rejects.toBeInstanceOf(axios.AxiosError);

    expect(tratador).toHaveBeenCalledTimes(1);
  });

  it("não encerra a sessão em 401 CREDENCIAIS_INVALIDAS (erro de login)", async () => {
    const tratador = vi.fn();
    definirTratadorSessaoExpirada(tratador);
    simularApi(401, { erro: "CREDENCIAIS_INVALIDAS", mensagem: "E-mail ou senha incorretos." });

    await expect(api.post("/auth/login", {})).rejects.toBeInstanceOf(axios.AxiosError);

    expect(tratador).not.toHaveBeenCalled();
  });
});
