import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "../App";
import { renderizar, usuarioDeTeste } from "../test/utils";

describe("MenuConta", () => {
  it("visitante vê Entrar e Criar conta", () => {
    renderizar(<App />);
    const cabecalho = within(screen.getByRole("banner"));
    expect(cabecalho.getByRole("link", { name: "Entrar" })).toHaveAttribute("href", "/login");
    expect(cabecalho.getByRole("link", { name: "Criar conta" })).toHaveAttribute("href", "/cadastro");
  });

  it("usuário autenticado abre o menu, acessa Minha conta e sai", async () => {
    const { usuario } = renderizar(<App />, { autenticado: true });
    const cabecalho = within(screen.getByRole("banner"));
    expect(cabecalho.getByText(`Olá, ${usuarioDeTeste.nome.split(" ")[0]}`)).toBeInTheDocument();

    const botao = screen.getByRole("button", { name: "Abrir menu da conta" });
    expect(botao).toHaveAttribute("aria-expanded", "false");
    await usuario.click(botao);
    expect(botao).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("menuitem", { name: "Minha conta" })).toHaveAttribute("href", "/conta");

    await usuario.click(screen.getByRole("menuitem", { name: "Sair" }));

    expect(cabecalho.getByRole("link", { name: "Entrar" })).toBeInTheDocument();
    expect(localStorage.getItem("token")).toBeNull();
  });

  it("fecha o menu com Escape", async () => {
    const { usuario } = renderizar(<App />, { autenticado: true });
    await usuario.click(screen.getByRole("button", { name: "Abrir menu da conta" }));
    expect(screen.getByRole("menu")).toBeInTheDocument();

    await usuario.keyboard("{Escape}");

    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });
});
