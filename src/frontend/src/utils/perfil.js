export const ROTULO_PERFIL = {
  HOSPEDE: "Hóspede",
  PROPRIETARIO: "Proprietário",
};

export const DESCRICAO_PERFIL = {
  HOSPEDE: "Quero encontrar e reservar acomodações.",
  PROPRIETARIO: "Quero anunciar e gerenciar minhas hospedagens.",
};

export const primeiroNome = (nome) => nome.trim().split(/\s+/)[0] ?? "";
