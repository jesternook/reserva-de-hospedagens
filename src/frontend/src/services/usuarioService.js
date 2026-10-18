import api from "./api";

export const cadastrarUsuario = async (dados) => {
  try {
    const response = await api.post("/usuarios", dados);
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message || "Erro ao cadastrar usuário",
      { cause: error }
    );
  }
};