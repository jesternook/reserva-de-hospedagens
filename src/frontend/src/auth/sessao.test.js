import { describe, expect, it } from "vitest";
import { CHAVE_TOKEN, CHAVE_USUARIO, lerSessao, limparSessao, salvarSessao } from "./sessao";

const usuario = { id: 1, nome: "Ana", perfil: "HOSPEDE" };

describe("sessao", () => {
  it("salva e restaura a sessão", () => {
    salvarSessao({ token: "t", usuario, expiraEm: Date.now() + 1000 });
    expect(localStorage.getItem(CHAVE_TOKEN)).toBe("t");
    expect(lerSessao()).toMatchObject({ token: "t", usuario });
  });

  it("descarta sessão expirada e limpa o armazenamento", () => {
    salvarSessao({ token: "t", usuario, expiraEm: Date.now() - 1 });
    expect(lerSessao()).toBeNull();
    expect(localStorage.getItem(CHAVE_TOKEN)).toBeNull();
    expect(localStorage.getItem(CHAVE_USUARIO)).toBeNull();
  });

  it("descarta registros corrompidos ou incompletos", () => {
    localStorage.setItem(CHAVE_TOKEN, "t");
    localStorage.setItem(CHAVE_USUARIO, "{não é json");
    expect(lerSessao()).toBeNull();

    localStorage.setItem(CHAVE_TOKEN, "t");
    localStorage.setItem(CHAVE_USUARIO, JSON.stringify({ id: "1", nome: "Ana", perfil: "ADMIN", expiraEm: Date.now() + 1000 }));
    expect(lerSessao()).toBeNull();
  });

  it("retorna null sem token", () => {
    localStorage.setItem(CHAVE_USUARIO, JSON.stringify({ ...usuario, expiraEm: Date.now() + 1000 }));
    expect(lerSessao()).toBeNull();
  });

  it("limpa as duas chaves", () => {
    salvarSessao({ token: "t", usuario, expiraEm: Date.now() + 1000 });
    limparSessao();
    expect(lerSessao()).toBeNull();
  });
});
