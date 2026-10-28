import api from "./api";

export const listarReservas = async () => {
  try {
    const response = await api.get("/reservas");
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.mensagem || "Erro ao listar reservas",
      { cause: error }
    );
  }
};

export const buscarReserva = async (id) => {
  try {
    const response = await api.get(`/reservas/${id}`);
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.mensagem || "Erro ao buscar reserva",
      { cause: error }
    );
  }
};

export const criarReserva = async (dados) => {
  try {
    const response = await api.post("/reservas", dados);
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.mensagem || "Erro ao criar reserva",
      { cause: error }
    );
  }
};

export const cancelarReserva = async (id) => {
  try {
    const response = await api.delete(`/reservas/${id}`);
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.mensagem || "Erro ao cancelar reserva",
      { cause: error }
    );
  }
};