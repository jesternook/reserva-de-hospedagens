import { screen, waitFor, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import App from "../../App";
import { alterarSenha, atualizarUsuario, excluirUsuario, obterUsuario } from "../../services/usuarioService";
import { erroDaApi, renderizar, usuarioDeTeste } from "../../test/utils";

vi.mock("../../services/usuarioService", () => ({
  obterUsuario: vi.fn(),
  atualizarUsuario: vi.fn(),
  alterarSenha: vi.fn(),
  excluirUsuario: vi.fn(),
}));

const conta = { ...usuarioDeTeste, email: "ana@exemplo.com" };

async function abrirConta() {
  const resultado = renderizar(<App />, { rota: "/conta", autenticado: true });
  await screen.findByRole("heading", { name: "Minha conta" });
  return resultado;
}

describe("Conta", () => {
  beforeEach(() => {
    obterUsuario.mockReset().mockResolvedValue(conta);
    atualizarUsuario.mockReset();
    alterarSenha.mockReset();
    excluirUsuario.mockReset();
  });

  it("carrega os dados do próprio usuário pela API", async () => {
    await abrirConta();

    expect(obterUsuario).toHaveBeenCalledWith(usuarioDeTeste.id);
    expect(screen.getByLabelText("Nome completo")).toHaveValue(conta.nome);
    expect(screen.getByLabelText("E-mail")).toHaveValue(conta.email);
    expect(screen.getByText("Hóspede")).toBeInTheDocument();
  });

  it("mostra erro de carregamento com opção de tentar novamente", async () => {
    obterUsuario.mockRejectedValueOnce(new Error("Erro ao carregar usuário")).mockResolvedValueOnce(conta);
    const { usuario } = renderizar(<App />, { rota: "/conta", autenticado: true });

    expect(await screen.findByRole("alert")).toHaveTextContent("Erro ao carregar usuário");
    await usuario.click(screen.getByRole("button", { name: "Tentar novamente" }));

    expect(await screen.findByRole("heading", { name: "Minha conta" })).toBeInTheDocument();
  });

  describe("dados pessoais", () => {
    it("só habilita salvar quando algo mudou e atualiza o nome no cabeçalho", async () => {
      atualizarUsuario.mockResolvedValue({ ...conta, nome: "Ana Souza" });
      const { usuario } = await abrirConta();
      const salvar = screen.getByRole("button", { name: "Salvar alterações" });
      expect(salvar).toBeDisabled();

      await usuario.clear(screen.getByLabelText("Nome completo"));
      await usuario.type(screen.getByLabelText("Nome completo"), "Ana Souza");
      expect(salvar).toBeEnabled();
      await usuario.click(salvar);

      expect(atualizarUsuario).toHaveBeenCalledWith(usuarioDeTeste.id, { nome: "Ana Souza", email: conta.email });
      expect(await screen.findByRole("status")).toHaveTextContent("Dados atualizados com sucesso.");
      expect(screen.getByText("Olá, Ana")).toBeInTheDocument();
      expect(JSON.parse(localStorage.getItem("usuario")).nome).toBe("Ana Souza");
    });

    it("mostra e-mail já cadastrado no campo", async () => {
      atualizarUsuario.mockRejectedValue(erroDaApi(409, "EMAIL_JA_CADASTRADO", "Já existe um usuário cadastrado com este e-mail."));
      const { usuario } = await abrirConta();

      await usuario.clear(screen.getByLabelText("E-mail"));
      await usuario.type(screen.getByLabelText("E-mail"), "outro@exemplo.com");
      await usuario.click(screen.getByRole("button", { name: "Salvar alterações" }));

      expect(await screen.findByText("Já existe um usuário cadastrado com este e-mail.")).toBeInTheDocument();
    });
  });

  describe("alterar senha", () => {
    it("valida antes de enviar", async () => {
      const { usuario } = await abrirConta();

      await usuario.click(screen.getByRole("button", { name: "Alterar senha" }));

      expect(screen.getByText("Informe a senha atual.")).toBeInTheDocument();
      expect(screen.getByText("Informe a nova senha.")).toBeInTheDocument();
      expect(alterarSenha).not.toHaveBeenCalled();
    });

    it("envia senha atual e nova e limpa o formulário", async () => {
      alterarSenha.mockResolvedValue();
      const { usuario } = await abrirConta();

      await usuario.type(screen.getByLabelText("Senha atual"), "antiga123");
      await usuario.type(screen.getByLabelText("Nova senha"), "nova12345");
      await usuario.type(screen.getByLabelText("Confirmar nova senha"), "nova12345");
      await usuario.click(screen.getByRole("button", { name: "Alterar senha" }));

      expect(alterarSenha).toHaveBeenCalledWith(usuarioDeTeste.id, { senhaAtual: "antiga123", novaSenha: "nova12345" });
      expect(await screen.findByText("Senha alterada com sucesso.")).toBeInTheDocument();
      expect(screen.getByLabelText("Senha atual")).toHaveValue("");
    });

    it("mostra senha atual incorreta no campo", async () => {
      alterarSenha.mockRejectedValue(erroDaApi(400, "SENHA_ATUAL_INCORRETA", "A senha atual informada está incorreta."));
      const { usuario } = await abrirConta();

      await usuario.type(screen.getByLabelText("Senha atual"), "errada123");
      await usuario.type(screen.getByLabelText("Nova senha"), "nova12345");
      await usuario.type(screen.getByLabelText("Confirmar nova senha"), "nova12345");
      await usuario.click(screen.getByRole("button", { name: "Alterar senha" }));

      expect(await screen.findByText("A senha atual informada está incorreta.")).toBeInTheDocument();
    });
  });

  describe("excluir conta", () => {
    it("pede confirmação e permite cancelar", async () => {
      const { usuario } = await abrirConta();

      await usuario.click(screen.getByRole("button", { name: "Excluir minha conta" }));
      const dialogo = screen.getByRole("dialog", { name: "Excluir conta?" });
      await usuario.click(within(dialogo).getByRole("button", { name: "Cancelar" }));

      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
      expect(excluirUsuario).not.toHaveBeenCalled();
    });

    it("exclui, encerra a sessão e leva ao login com aviso", async () => {
      excluirUsuario.mockResolvedValue();
      const { usuario } = await abrirConta();

      await usuario.click(screen.getByRole("button", { name: "Excluir minha conta" }));
      await usuario.click(screen.getByRole("button", { name: "Sim, excluir" }));

      expect(excluirUsuario).toHaveBeenCalledWith(usuarioDeTeste.id);
      expect(await screen.findByRole("heading", { name: "Entrar" })).toBeInTheDocument();
      expect(screen.getByRole("status")).toHaveTextContent("Sua conta foi excluída.");
      expect(localStorage.getItem("token")).toBeNull();
    });

    it("mostra o motivo quando a API recusa a exclusão (409)", async () => {
      excluirUsuario.mockRejectedValue(
        erroDaApi(409, "USUARIO_POSSUI_RESERVAS_ATIVAS", "O usuário possui reservas confirmadas ativas; cancele-as antes de excluir a conta.")
      );
      const { usuario } = await abrirConta();

      await usuario.click(screen.getByRole("button", { name: "Excluir minha conta" }));
      await usuario.click(screen.getByRole("button", { name: "Sim, excluir" }));

      await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
      expect(screen.getByRole("alert")).toHaveTextContent("reservas confirmadas ativas");
      expect(screen.getByRole("heading", { name: "Minha conta" })).toBeInTheDocument();
    });
  });
});
