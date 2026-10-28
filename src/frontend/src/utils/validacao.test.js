import { describe, expect, it } from "vitest";
import {
  mapearDetalhesParaCampos,
  somenteErros,
  validarConfirmacaoSenha,
  validarEmail,
  validarNome,
  validarSenha,
} from "./validacao";

describe("validacao", () => {
  it("exige nome e limita a 150 caracteres", () => {
    expect(validarNome("")).toBe("Informe seu nome.");
    expect(validarNome("   ")).toBe("Informe seu nome.");
    expect(validarNome("a".repeat(151))).toMatch(/150/);
    expect(validarNome("Ana Silva")).toBeNull();
  });

  it("valida o formato do e-mail", () => {
    expect(validarEmail("")).toBe("Informe seu e-mail.");
    expect(validarEmail("sem-arroba")).toBe("Informe um e-mail válido.");
    expect(validarEmail("com espaco@x.com")).toBe("Informe um e-mail válido.");
    expect(validarEmail("ana@exemplo.com")).toBeNull();
  });

  it("exige senha com no mínimo 8 caracteres", () => {
    expect(validarSenha("")).toBe("Informe a senha.");
    expect(validarSenha("1234567")).toBe("A senha deve ter no mínimo 8 caracteres.");
    expect(validarSenha("12345678")).toBeNull();
    expect(validarSenha("", "nova senha")).toBe("Informe a nova senha.");
  });

  it("confere a confirmação de senha", () => {
    expect(validarConfirmacaoSenha("abcdefgh", "")).toBe("Confirme a senha.");
    expect(validarConfirmacaoSenha("abcdefgh", "abcdefgX")).toBe("As senhas não coincidem.");
    expect(validarConfirmacaoSenha("abcdefgh", "abcdefgh")).toBeNull();
  });

  it("filtra só os campos com erro", () => {
    expect(somenteErros({ nome: null, email: "Informe seu e-mail." })).toEqual({ email: "Informe seu e-mail." });
  });

  it("mapeia os detalhes de DADOS_INVALIDOS para a primeira mensagem de cada campo", () => {
    expect(mapearDetalhesParaCampos({ email: ["inválido", "outro"], senha: [] })).toEqual({ email: "inválido" });
    expect(mapearDetalhesParaCampos(undefined)).toEqual({});
  });
});
