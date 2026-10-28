import api from "./api";

export const cadastrarUsuario = async (dados) => {
  try {
    const response = await api.post("/usuarios", dados);
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.mensagem || "Erro ao cadastrar usuário",
      { cause: error }
    );
  }
};

export const obterUsuario = async (id) => {
  try {
    const response = await api.get(`/usuarios/${id}`);
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.mensagem || "Erro ao carregar usuário",
      { cause: error }
    );
  }
};

export const atualizarUsuario = async (id, dados) => {
  try {
    const response = await api.put(`/usuarios/${id}`, dados);
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.mensagem || "Erro ao atualizar usuário",
      { cause: error }
    );
  }
};

export const alterarSenha = async (id, dados) => {
  try {
    await api.put(`/usuarios/${id}/senha`, dados);
  } catch (error) {
    throw new Error(
      error.response?.data?.mensagem || "Erro ao alterar senha",
      { cause: error }
    );
  }
};

export const excluirUsuario = async (id) => {
  try {
    await api.delete(`/usuarios/${id}`);
  } catch (error) {
    throw new Error(
      error.response?.data?.mensagem || "Erro ao excluir usuário",
      { cause: error }
    );
  }
};
