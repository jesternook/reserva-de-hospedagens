import api from "./api";

// Chave para armazenamento no localStorage quando o backend estiver offline
const LOCAL_STORAGE_KEY = "mock_minhas_hospedagens";

function obterHospedagensLocais() {
  try {
    const dados = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (dados) return JSON.parse(dados);
  } catch {
    // ignora
  }

  // Dados iniciais de demonstração baseados nos wireframes da Etapa 1
  return [
    {
      id: 101,
      proprietarioId: 1,
      titulo: "Chalé Suíço com Vista para a Serra da Moeda",
      descricao:
        "Acomodação acolhedora no topo da serra, com lareira, hidromassagem, cozinha gourmet completa e vista panorâmica para o pôr do sol.",
      cep: "35400000",
      logradouro: "Estrada dos Mirantes",
      numero: "450",
      complemento: "Chalé 02",
      bairro: "Serra",
      cidade: "Brumadinho",
      estado: "MG",
      capacidadeHospedes: 4,
      precoPorNoite: 380.0,
      status: "PUBLICADO",
      fotoCapa:
        "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80",
      fotos: [
        {
          id: 1,
          url: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80",
          isCapa: true,
        },
        {
          id: 2,
          url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
          isCapa: false,
        },
      ],
      criadoEm: "2026-10-20T10:00:00Z",
      atualizadoEm: "2026-10-25T14:30:00Z",
    },
    {
      id: 102,
      proprietarioId: 1,
      titulo: "Loft Moderno no Bairro Funcionários",
      descricao:
        "Loft executivo mobiliado e decorado, próximo a restaurantes e centros de convenções. Wi-Fi de alta velocidade, ar-condicionado e vaga.",
      cep: "30130010",
      logradouro: "Avenida Getúlio Vargas",
      numero: "1250",
      complemento: "Apto 804",
      bairro: "Funcionários",
      cidade: "Belo Horizonte",
      estado: "MG",
      capacidadeHospedes: 2,
      precoPorNoite: 220.0,
      status: "PAUSADO",
      fotoCapa:
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80",
      fotos: [
        {
          id: 3,
          url: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80",
          isCapa: true,
        },
      ],
      criadoEm: "2026-10-22T08:00:00Z",
      atualizadoEm: "2026-10-26T18:00:00Z",
    },
  ];
}

function salvarHospedagensLocais(lista) {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(lista));
  } catch {
    // ignora
  }
}

/**
 * Cria nova acomodação.
 */
export const criarHospedagem = async (dados) => {
  try {
    const response = await api.post("/gestao-hospedagens", dados);
    return response.data;
  } catch (error) {
    if (!error.response || error.code === "ERR_NETWORK") {
      const lista = obterHospedagensLocais();
      const novoId = lista.length > 0 ? Math.max(...lista.map((h) => h.id)) + 1 : 101;

      const fotosLista = (dados.fotosUrls || []).map((url, i) => ({
        id: Date.now() + i,
        url,
        isCapa: i === 0,
      }));

      const novaHospedagem = {
        id: novoId,
        proprietarioId: 1,
        titulo: dados.titulo,
        descricao: dados.descricao,
        cep: dados.cep,
        logradouro: dados.logradouro,
        numero: dados.numero,
        complemento: dados.complemento || null,
        bairro: dados.bairro,
        cidade: dados.cidade,
        estado: dados.estado,
        capacidadeHospedes: dados.capacidadeHospedes,
        precoPorNoite: dados.precoPorNoite,
        status: "PUBLICADO",
        fotoCapa: fotosLista[0]?.url || "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80",
        fotos: fotosLista,
        criadoEm: new Date().toISOString(),
        atualizadoEm: new Date().toISOString(),
      };

      lista.unshift(novaHospedagem);
      salvarHospedagensLocais(lista);
      return novaHospedagem;
    }

    const { status, data } = error.response;
    if (status === 401) throw new Error("Não autenticado (HTTP 401): Faça login como PROPRIETÁRIO.", { cause: error });
    if (status === 403) throw new Error("Acesso negado (HTTP 403): Requer perfil de PROPRIETÁRIO.", { cause: error });
    if (data?.errors) {
      const msg = Object.entries(data.errors).map(([k, v]) => `${k}: ${v}`).join(" | ");
      throw new Error(`Dados inválidos: ${msg}`, { cause: error });
    }
    throw new Error(data?.mensagem || data?.message || `Erro do servidor (HTTP ${status})`, { cause: error });
  }
};

/**
 * Busca acomodação por ID.
 */
export const buscarHospedagem = async (id) => {
  try {
    const response = await api.get(`/gestao-hospedagens/${id}`);
    return response.data;
  } catch (error) {
    if (!error.response || error.code === "ERR_NETWORK") {
      const lista = obterHospedagensLocais();
      const encontrada = lista.find((h) => String(h.id) === String(id));
      if (encontrada) return encontrada;
    }
    throw new Error(
      error.response?.data?.mensagem || error.response?.data?.message || `Acomodação #${id} não encontrada.`,
      { cause: error }
    );
  }
};

/**
 * Lista as propriedades do proprietário.
 */
export const listarMinhasPropriedades = async () => {
  try {
    const response = await api.get("/gestao-hospedagens/minhas-propriedades");
    return response.data;
  } catch (error) {
    if (!error.response || error.code === "ERR_NETWORK") {
      return obterHospedagensLocais();
    }
    throw new Error(
      error.response?.data?.mensagem || error.response?.data?.message || "Erro ao listar propriedades do servidor.",
      { cause: error }
    );
  }
};

/**
 * Atualiza acomodação.
 */
export const atualizarHospedagem = async (id, dados) => {
  try {
    const response = await api.put(`/gestao-hospedagens/${id}`, dados);
    return response.data;
  } catch (error) {
    if (!error.response || error.code === "ERR_NETWORK") {
      const lista = obterHospedagensLocais();
      const idx = lista.findIndex((h) => String(h.id) === String(id));
      if (idx !== -1) {
        lista[idx] = {
          ...lista[idx],
          ...dados,
          atualizadoEm: new Date().toISOString(),
        };
        salvarHospedagensLocais(lista);
        return lista[idx];
      }
    }
    throw new Error(
      error.response?.data?.mensagem || error.response?.data?.message || `Erro ao atualizar acomodação #${id}.`,
      { cause: error }
    );
  }
};

/**
 * Exclui acomodação (Soft Delete).
 */
export const excluirHospedagem = async (id) => {
  try {
    const response = await api.delete(`/gestao-hospedagens/${id}`);
    return response.data;
  } catch (error) {
    if (!error.response || error.code === "ERR_NETWORK") {
      const lista = obterHospedagensLocais();
      const idx = lista.findIndex((h) => String(h.id) === String(id));
      if (idx !== -1) {
        lista[idx].status = "EXCLUIDO";
        salvarHospedagensLocais(lista);
        return { success: true };
      }
    }
    throw new Error(
      error.response?.data?.mensagem || error.response?.data?.message || `Erro ao excluir acomodação #${id}.`,
      { cause: error }
    );
  }
};

/**
 * Registra bloqueio manual de datas.
 */
export const criarBloqueio = async (id, dados) => {
  try {
    const response = await api.post(`/gestao-hospedagens/${id}/bloqueios`, dados);
    return response.data;
  } catch (error) {
    if (!error.response || error.code === "ERR_NETWORK") {
      return {
        id: Date.now(),
        checkIn: dados.checkIn,
        checkOut: dados.checkOut,
        motivo: dados.motivo,
      };
    }
    throw new Error(
      error.response?.data?.mensagem || error.response?.data?.message || "Erro ao criar bloqueio de datas no servidor.",
      { cause: error }
    );
  }
};
