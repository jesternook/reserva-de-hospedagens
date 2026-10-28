import { render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import AuthProvider from "../auth/AuthProvider";
import { salvarSessao } from "../auth/sessao";

export const usuarioDeTeste = { id: 42, nome: "Ana Silva", perfil: "HOSPEDE" };

export const sessaoDeTeste = () => ({
  token: "token-de-teste",
  usuario: usuarioDeTeste,
  expiraEm: Date.now() + 3_600_000,
});

export function renderizar(ui, { rota = "/", autenticado = false } = {}) {
  if (autenticado) salvarSessao(sessaoDeTeste());
  const usuario = userEvent.setup();
  const resultado = render(
    <MemoryRouter initialEntries={[rota]}>
      <AuthProvider>{ui}</AuthProvider>
    </MemoryRouter>
  );
  return { usuario, ...resultado };
}

export const erroDaApi = (status, codigo, mensagem, detalhes) =>
  new Error(mensagem, {
    cause: { isAxiosError: true, response: { status, data: { erro: codigo, mensagem, detalhes } } },
  });
