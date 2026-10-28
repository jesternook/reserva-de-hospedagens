export const CHAVE_TOKEN = "token";
export const CHAVE_USUARIO = "usuario";

const PERFIS = ["HOSPEDE", "PROPRIETARIO"];

const usuarioValido = (valor) =>
  typeof valor === "object" &&
  valor !== null &&
  typeof valor.id === "number" &&
  typeof valor.nome === "string" &&
  PERFIS.includes(valor.perfil) &&
  typeof valor.expiraEm === "number";

const ignorarFalhaDeArmazenamento = (acao) => {
  try {
    acao();
  } catch {
    return undefined;
  }
};

export const lerSessao = (agora = Date.now()) => {
  try {
    const token = localStorage.getItem(CHAVE_TOKEN);
    const bruto = localStorage.getItem(CHAVE_USUARIO);
    if (!token || !bruto) return null;

    const guardado = JSON.parse(bruto);
    if (!usuarioValido(guardado) || guardado.expiraEm <= agora) {
      limparSessao();
      return null;
    }

    const { expiraEm, ...usuario } = guardado;
    return { token, usuario, expiraEm };
  } catch {
    return null;
  }
};

export const salvarSessao = ({ token, usuario, expiraEm }) =>
  ignorarFalhaDeArmazenamento(() => {
    localStorage.setItem(CHAVE_TOKEN, token);
    localStorage.setItem(CHAVE_USUARIO, JSON.stringify({ ...usuario, expiraEm }));
  });

export const limparSessao = () =>
  ignorarFalhaDeArmazenamento(() => {
    localStorage.removeItem(CHAVE_TOKEN);
    localStorage.removeItem(CHAVE_USUARIO);
  });
