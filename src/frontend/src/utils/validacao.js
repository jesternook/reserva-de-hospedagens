export const NOME_TAMANHO_MAXIMO = 150;
export const EMAIL_TAMANHO_MAXIMO = 150;
export const SENHA_TAMANHO_MINIMO = 8;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+$/;

export const validarNome = (nome) => {
  const valor = nome.trim();
  if (!valor) return "Informe seu nome.";
  if (valor.length > NOME_TAMANHO_MAXIMO) return `O nome deve ter no máximo ${NOME_TAMANHO_MAXIMO} caracteres.`;
  return null;
};

export const validarEmail = (email) => {
  const valor = email.trim();
  if (!valor) return "Informe seu e-mail.";
  if (valor.length > EMAIL_TAMANHO_MAXIMO || !EMAIL_REGEX.test(valor)) return "Informe um e-mail válido.";
  return null;
};

export const validarSenha = (senha, rotulo = "senha") => {
  if (!senha) return `Informe a ${rotulo}.`;
  if (senha.length < SENHA_TAMANHO_MINIMO) return `A ${rotulo} deve ter no mínimo ${SENHA_TAMANHO_MINIMO} caracteres.`;
  return null;
};

export const validarSenhaObrigatoria = (senha, rotulo = "senha") => (senha ? null : `Informe a ${rotulo}.`);

export const validarConfirmacaoSenha = (senha, confirmacao) => {
  if (!confirmacao) return "Confirme a senha.";
  if (senha !== confirmacao) return "As senhas não coincidem.";
  return null;
};

export const somenteErros = (candidatos) => {
  const erros = {};
  for (const [campo, mensagem] of Object.entries(candidatos)) {
    if (mensagem) erros[campo] = mensagem;
  }
  return erros;
};

export const mapearDetalhesParaCampos = (detalhes) => {
  const erros = {};
  for (const [campo, mensagens] of Object.entries(detalhes ?? {})) {
    if (Array.isArray(mensagens) && mensagens.length > 0) erros[campo] = mensagens[0];
  }
  return erros;
};
