import api from "./api";

export const criarHospedagem = async (dados) => {
  try {
    const response = await api.post("/gestao-hospedagens", dados);
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message || "Erro ao criar hospedagem"
    );
  }
};

export const buscarHospedagem = async (id) => {
  try {
    const response = await api.get(`/gestao-hospedagens/${id}`);
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message || "Erro ao buscar hospedagem"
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
      error.response?.data?.message || "Erro ao listar propriedades"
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
      error.response?.data?.message || "Erro ao atualizar hospedagem"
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
      error.response?.data?.message || "Erro ao excluir hospedagem"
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
      error.response?.data?.message || "Erro ao criar bloqueio"
    );
  }
};