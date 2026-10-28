import { act, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useAuth } from "./useAuth";
import { CHAVE_TOKEN, salvarSessao } from "./sessao";
import { renderizar, sessaoDeTeste, usuarioDeTeste } from "../test/utils";

function Sonda() {
  const { usuario, autenticado, entrar, sair, atualizarUsuario } = useAuth();
  return (
    <div>
      <p>{autenticado ? `logado:${usuario.nome}` : "anonimo"}</p>
      <button onClick={() => entrar({ token: "novo-token", expiresIn: 3600, usuario: { id: 7, nome: "Bia Souza", perfil: "PROPRIETARIO" } })}>
        entrar
      </button>
      <button onClick={sair}>sair</button>
      <button onClick={() => atualizarUsuario({ nome: "Bia Lima" })}>renomear</button>
    </div>
  );
}

describe("AuthProvider", () => {
  it("começa anônimo sem sessão guardada", () => {
    renderizar(<Sonda />);
    expect(screen.getByText("anonimo")).toBeInTheDocument();
  });

  it("restaura a sessão válida do localStorage", () => {
    renderizar(<Sonda />, { autenticado: true });
    expect(screen.getByText(`logado:${usuarioDeTeste.nome}`)).toBeInTheDocument();
  });

  it("não restaura sessão expirada", () => {
    salvarSessao({ ...sessaoDeTeste(), expiraEm: Date.now() - 1 });
    renderizar(<Sonda />);
    expect(screen.getByText("anonimo")).toBeInTheDocument();
  });

  it("entrar persiste token e usuário; sair limpa tudo", async () => {
    const { usuario } = renderizar(<Sonda />);

    await usuario.click(screen.getByText("entrar"));
    expect(screen.getByText("logado:Bia Souza")).toBeInTheDocument();
    expect(localStorage.getItem(CHAVE_TOKEN)).toBe("novo-token");

    await usuario.click(screen.getByText("sair"));
    expect(screen.getByText("anonimo")).toBeInTheDocument();
    expect(localStorage.getItem(CHAVE_TOKEN)).toBeNull();
  });

  it("atualizarUsuario sincroniza o resumo em memória e no armazenamento", async () => {
    const { usuario } = renderizar(<Sonda />, { autenticado: true });

    await usuario.click(screen.getByText("renomear"));

    expect(screen.getByText("logado:Bia Lima")).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem("usuario")).nome).toBe("Bia Lima");
  });

  describe("expiração automática", () => {
    beforeEach(() => vi.useFakeTimers());
    afterEach(() => vi.useRealTimers());

    it("encerra a sessão quando o prazo do token vence", () => {
      salvarSessao({ ...sessaoDeTeste(), expiraEm: Date.now() + 5_000 });
      renderizar(<Sonda />);
      expect(screen.getByText(`logado:${usuarioDeTeste.nome}`)).toBeInTheDocument();

      act(() => vi.advanceTimersByTime(5_001));

      expect(screen.getByText("anonimo")).toBeInTheDocument();
    });
  });
});
