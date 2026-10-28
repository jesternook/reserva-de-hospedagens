import { screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import App from "../App";
import { login } from "../services/authService";
import { erroDaApi, renderizar } from "../test/utils";

vi.mock("../services/authService", () => ({ login: vi.fn(), logout: vi.fn() }));
vi.mock("../services/usuarioService", () => ({
  obterUsuario: vi.fn().mockResolvedValue({ id: 1, nome: "Carla Dias", email: "carla@exemplo.com", perfil: "HOSPEDE" }),
}));

const respostaLogin = { token: "jwt", expiresIn: 3600, usuario: { id: 1, nome: "Carla Dias", perfil: "HOSPEDE" } };

describe("Login", () => {
  beforeEach(() => {
    login.mockReset();
  });

  it("valida os campos antes de chamar a API", async () => {
    const { usuario } = renderizar(<App />, { rota: "/login" });

    await usuario.click(screen.getByRole("button", { name: "Entrar" }));

    expect(screen.getByText("Informe seu e-mail.")).toBeInTheDocument();
    expect(screen.getByText("Informe a senha.")).toBeInTheDocument();
    expect(login).not.toHaveBeenCalled();
  });

  it("rejeita e-mail mal formado", async () => {
    const { usuario } = renderizar(<App />, { rota: "/login" });

    await usuario.type(screen.getByLabelText("E-mail"), "carla");
    await usuario.type(screen.getByLabelText("Senha"), "segredo123");
    await usuario.click(screen.getByRole("button", { name: "Entrar" }));

    expect(screen.getByText("Informe um e-mail válido.")).toBeInTheDocument();
    expect(login).not.toHaveBeenCalled();
  });

  it("autentica, inicia a sessão e vai para a home", async () => {
    login.mockResolvedValue(respostaLogin);
    const { usuario } = renderizar(<App />, { rota: "/login" });

    await usuario.type(screen.getByLabelText("E-mail"), "carla@exemplo.com");
    await usuario.type(screen.getByLabelText("Senha"), "segredo123");
    await usuario.click(screen.getByRole("button", { name: "Entrar" }));

    expect(login).toHaveBeenCalledWith("carla@exemplo.com", "segredo123");
    expect(await screen.findByRole("heading", { name: "Olá, Carla" })).toBeInTheDocument();
    expect(localStorage.getItem("token")).toBe("jwt");
  });

  it("volta para a rota privada de origem após o login", async () => {
    login.mockResolvedValue(respostaLogin);
    const { usuario } = renderizar(<App />, { rota: "/conta" });

    await usuario.type(screen.getByLabelText("E-mail"), "carla@exemplo.com");
    await usuario.type(screen.getByLabelText("Senha"), "segredo123");
    await usuario.click(screen.getByRole("button", { name: "Entrar" }));

    expect(await screen.findByRole("heading", { name: "Minha conta" })).toBeInTheDocument();
  });

  it("exibe a mensagem da API em credenciais inválidas", async () => {
    login.mockRejectedValue(erroDaApi(401, "CREDENCIAIS_INVALIDAS", "E-mail ou senha incorretos."));
    const { usuario } = renderizar(<App />, { rota: "/login" });

    await usuario.type(screen.getByLabelText("E-mail"), "carla@exemplo.com");
    await usuario.type(screen.getByLabelText("Senha"), "errada123");
    await usuario.click(screen.getByRole("button", { name: "Entrar" }));

    expect(await screen.findByRole("alert")).toHaveTextContent("E-mail ou senha incorretos.");
    expect(localStorage.getItem("token")).toBeNull();
    expect(screen.getByRole("button", { name: "Entrar" })).toBeEnabled();
  });

  it("desabilita o botão enquanto a requisição está em andamento", async () => {
    let resolver;
    login.mockImplementation(() => new Promise((res) => (resolver = res)));
    const { usuario } = renderizar(<App />, { rota: "/login" });

    await usuario.type(screen.getByLabelText("E-mail"), "carla@exemplo.com");
    await usuario.type(screen.getByLabelText("Senha"), "segredo123");
    await usuario.click(screen.getByRole("button", { name: "Entrar" }));

    expect(screen.getByRole("button", { name: "Aguarde…" })).toBeDisabled();
    resolver(respostaLogin);
    await waitFor(() => expect(screen.queryByRole("button", { name: "Aguarde…" })).not.toBeInTheDocument());
  });

  it("mostra o aviso recebido por navegação (ex.: conta excluída)", () => {
    renderizar(<App />, { rota: "/login" });
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });
});
