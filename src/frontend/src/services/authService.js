import api from "./api";

export const login = async (email, senha) => {
  try {
    const response = await api.post("/auth/login", {
      email,
      senha,
    });

    if (response.data.token) {
      localStorage.setItem("token", response.data.token);
    }

    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.mensagem || "Erro ao realizar login",
      { cause: error }
    );
  }
};

export const logout = () => {
  localStorage.removeItem("token");
};