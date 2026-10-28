import api from "./api";

export const criarHospedagem = async (dados) => {
  try {
    const response = await api.post("/gestao-hospedagens", dados);
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.mensagem || "Erro ao criar hospedagem",
      { cause: error }
    );
  }
};

export const buscarHospedagem = async (id) => {
  try {
    const response = await api.get(`/gestao-hospedagens/${id}`);
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.mensagem || "Erro ao buscar hospedagem",
      { cause: error }
    );
  }
};

export const listarMinhasPropriedades = async () => {
  try {
    const response = await api.get(
      "/gestao-hospedagens/minhas-propriedades"
    );
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.mensagem || "Erro ao listar propriedades",
      { cause: error }
    );
  }
};

export const atualizarHospedagem = async (id, dados) => {
  try {
    const response = await api.put(
      `/gestao-hospedagens/${id}`,
      dados
    );

    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.mensagem || "Erro ao atualizar hospedagem",
      { cause: error }
    );
  }
};

export const excluirHospedagem = async (id) => {
  try {
    const response = await api.delete(
      `/gestao-hospedagens/${id}`
    );

    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.mensagem || "Erro ao excluir hospedagem",
      { cause: error }
    );
  }
};

export const criarBloqueio = async (id, dados) => {
  try {
    const response = await api.post(
      `/gestao-hospedagens/${id}/bloqueios`,
      dados
    );

    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.mensagem || "Erro ao criar bloqueio",
      { cause: error }
    );
  }
};