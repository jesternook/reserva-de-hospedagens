import { screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import App from "../App";
import { login } from "../services/authService";
import { cadastrarUsuario } from "../services/usuarioService";
import { erroDaApi, renderizar } from "../test/utils";

vi.mock("../services/authService", () => ({ login: vi.fn(), logout: vi.fn() }));
vi.mock("../services/usuarioService", () => ({ cadastrarUsuario: vi.fn() }));

const dados = { nome: "Davi Rocha", email: "davi@exemplo.com", senha: "segredo123" };

async function irParaDados(usuario, perfil = "Proprietário") {
  await usuario.click(screen.getByLabelText(new RegExp(perfil)));
  await usuario.click(screen.getByRole("button", { name: "Continuar" }));
}

async function preencherDados(usuario, { confirmacao = dados.senha } = {}) {
  await usuario.type(screen.getByLabelText("Nome completo"), dados.nome);
  await usuario.type(screen.getByLabelText("E-mail"), dados.email);
  await usuario.type(screen.getByLabelText("Senha"), dados.senha);
  await usuario.type(screen.getByLabelText("Confirmar senha"), confirmacao);
}

describe("Cadastro", () => {
  beforeEach(() => {
    login.mockReset();
    cadastrarUsuario.mockReset();
  });

  it("exige a escolha do perfil para continuar", async () => {
    const { usuario } = renderizar(<App />, { rota: "/cadastro" });

    await usuario.click(screen.getByRole("button", { name: "Continuar" }));

    expect(screen.getByRole("alert")).toHaveTextContent("Escolha como você quer usar a plataforma.");
    expect(screen.queryByLabelText("Nome completo")).not.toBeInTheDocument();
  });

  it("avança para os dados com o perfil escolhido e permite voltar", async () => {
    const { usuario } = renderizar(<App />, { rota: "/cadastro" });

    await irParaDados(usuario, "Hóspede");
    expect(screen.getByRole("heading", { name: "Cadastro de Hóspede" })).toBeInTheDocument();

    await usuario.click(screen.getByRole("button", { name: "Voltar" }));
    expect(screen.getByRole("heading", { name: "Criar conta" })).toBeInTheDocument();
    expect(screen.getByLabelText(/Hóspede/)).toBeChecked();
  });

  it("valida os dados antes de chamar a API", async () => {
    const { usuario } = renderizar(<App />, { rota: "/cadastro" });
    await irParaDados(usuario);

    await usuario.type(screen.getByLabelText("Senha"), "curta");
    await usuario.type(screen.getByLabelText("Confirmar senha"), "diferente");
    await usuario.click(screen.getByRole("button", { name: "Finalizar" }));

    expect(screen.getByText("Informe seu nome.")).toBeInTheDocument();
    expect(screen.getByText("Informe seu e-mail.")).toBeInTheDocument();
    expect(screen.getByText("A senha deve ter no mínimo 8 caracteres.")).toBeInTheDocument();
    expect(screen.getByText("As senhas não coincidem.")).toBeInTheDocument();
    expect(cadastrarUsuario).not.toHaveBeenCalled();
  });

  it("cadastra, faz login automático e vai para a home", async () => {
    cadastrarUsuario.mockResolvedValue({ id: 9, ...dados, perfil: "PROPRIETARIO" });
    login.mockResolvedValue({ token: "jwt", expiresIn: 3600, usuario: { id: 9, nome: dados.nome, perfil: "PROPRIETARIO" } });
    const { usuario } = renderizar(<App />, { rota: "/cadastro" });

    await irParaDados(usuario);
    await preencherDados(usuario);
    await usuario.click(screen.getByRole("button", { name: "Finalizar" }));

    expect(cadastrarUsuario).toHaveBeenCalledWith({ ...dados, perfil: "PROPRIETARIO" });
    expect(login).toHaveBeenCalledWith(dados.email, dados.senha);
    expect(await screen.findByRole("heading", { name: "Olá, Davi" })).toBeInTheDocument();
    expect(screen.getByText("Proprietário")).toBeInTheDocument();
  });

  it("mostra o erro de e-mail já cadastrado no campo", async () => {
    cadastrarUsuario.mockRejectedValue(erroDaApi(409, "EMAIL_JA_CADASTRADO", "Já existe um usuário cadastrado com este e-mail."));
    const { usuario } = renderizar(<App />, { rota: "/cadastro" });

    await irParaDados(usuario);
    await preencherDados(usuario);
    await usuario.click(screen.getByRole("button", { name: "Finalizar" }));

    expect(await screen.findByText("Já existe um usuário cadastrado com este e-mail.")).toBeInTheDocument();
    expect(screen.getByLabelText("E-mail")).toHaveAttribute("aria-invalid", "true");
    expect(login).not.toHaveBeenCalled();
  });

  it("mapeia os detalhes de DADOS_INVALIDOS para os campos", async () => {
    cadastrarUsuario.mockRejectedValue(
      erroDaApi(400, "DADOS_INVALIDOS", "Um ou mais campos são inválidos.", { perfil: ["O campo 'perfil' deve ser HOSPEDE ou PROPRIETARIO."], nome: ["Nome inválido."] })
    );
    const { usuario } = renderizar(<App />, { rota: "/cadastro" });

    await irParaDados(usuario);
    await preencherDados(usuario);
    await usuario.click(screen.getByRole("button", { name: "Finalizar" }));

    expect(await screen.findByText("Nome inválido.")).toBeInTheDocument();
    expect(screen.getByText("Um ou mais campos são inválidos.")).toBeInTheDocument();
  });

  it("se o login automático falhar, leva ao login com aviso", async () => {
    cadastrarUsuario.mockResolvedValue({ id: 9, ...dados, perfil: "PROPRIETARIO" });
    login.mockRejectedValue(new Error("Erro ao realizar login"));
    const { usuario } = renderizar(<App />, { rota: "/cadastro" });

    await irParaDados(usuario);
    await preencherDados(usuario);
    await usuario.click(screen.getByRole("button", { name: "Finalizar" }));

    expect(await screen.findByRole("heading", { name: "Entrar" })).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("Conta criada com sucesso.");
  });
});
