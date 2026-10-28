import api from "./api";

// Lista hospedagens com filtros de busca e paginação
export const listarHospedagens = async (filtros = {}) => {
  try {
    const response = await api.get("/hospedagens", {
      params: filtros,
    });

    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.mensagem ||
        "Erro ao listar hospedagens",
      { cause: error }
    );
  }
};

// Busca os detalhes públicos de uma hospedagem pelo ID
export const buscarHospedagemPublica = async (id) => {
  try {
    const response = await api.get(`/hospedagens/${id}`);

    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.mensagem ||
        "Erro ao buscar hospedagem",
      { cause: error }
    );
  }
};

// Consulta os períodos indisponíveis no calendário
export const verificarDisponibilidade = async (
  id,
  periodo = {}
) => {
  try {
    const response = await api.get(
      `/hospedagens/${id}/disponibilidade`,
      {
        params: periodo,
      }
    );

    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.mensagem ||
        "Erro ao verificar disponibilidade",
      { cause: error }
    );
  }
};