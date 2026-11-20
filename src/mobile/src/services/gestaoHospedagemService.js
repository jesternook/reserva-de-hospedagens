import api, { extrairMensagemErro } from './api';
import mobileStorage from './storage';

const STORAGE_KEY = 'mobile_gestao_hospedagens';
const OFFLINE_QUEUE_KEY = 'mobile_hospedagens_offline_queue';

// Base de dados inicial padrão para modo offline/demonstração
export const DADOS_INICIAIS = [
  {
    id: 101,
    proprietarioId: 1,
    titulo: 'Chalé Suíço com Vista para a Serra da Moeda',
    descricao:
      'Acomodação acolhedora no topo da serra, com lareira, hidromassagem, cozinha gourmet completa e vista panorâmica para o pôr do sol.',
    cep: '35400000',
    logradouro: 'Estrada dos Mirantes',
    numero: '450',
    complemento: 'Chalé 02',
    bairro: 'Serra',
    cidade: 'Brumadinho',
    estado: 'MG',
    capacidadeHospedes: 4,
    precoPorNoite: 380.0,
    status: 'PUBLICADO',
    fotoCapa:
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80',
    fotos: [
      {
        id: 1,
        url: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80',
        isCapa: true,
      },
      {
        id: 2,
        url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
        isCapa: false,
      },
    ],
    criadoEm: '2026-10-20T10:00:00Z',
    atualizadoEm: '2026-10-25T14:30:00Z',
  },
  {
    id: 102,
    proprietarioId: 1,
    titulo: 'Loft Moderno no Bairro Funcionários',
    descricao:
      'Loft executivo mobiliado e decorado, próximo a restaurantes e centros de convenções. Wi-Fi de alta velocidade, ar-condicionado e vaga.',
    cep: '30130010',
    logradouro: 'Avenida Getúlio Vargas',
    numero: '1250',
    complemento: 'Apto 804',
    bairro: 'Funcionários',
    cidade: 'Belo Horizonte',
    estado: 'MG',
    capacidadeHospedes: 2,
    precoPorNoite: 220.0,
    status: 'PAUSADO',
    fotoCapa:
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80',
    fotos: [
      {
        id: 3,
        url: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80',
        isCapa: true,
      },
    ],
    criadoEm: '2026-10-22T08:00:00Z',
    atualizadoEm: '2026-10-26T18:00:00Z',
  },
];

export const gestaoHospedagemService = {
  /**
   * Obtém a lista salva em cache local.
   */
  async obterHospedagensLocais() {
    try {
      const data = await mobileStorage.getItem(STORAGE_KEY);
      if (data) {
        return JSON.parse(data);
      }
    } catch {
      // ignora e usa padrão
    }
    await this.salvarHospedagensLocais(DADOS_INICIAIS);
    return DADOS_INICIAIS;
  },

  /**
   * Salva a lista de propriedades no cache local.
   */
  async salvarHospedagensLocais(lista) {
    try {
      await mobileStorage.setItem(STORAGE_KEY, JSON.stringify(lista));
    } catch (e) {
      console.warn('Falha ao persistir no cache móvel:', e);
    }
  },

  /**
   * Lista propriedades do anfitrião autenticado com suporte a resiliência offline.
   */
  async listarMinhasPropriedades() {
    try {
      const response = await api.get('/gestao-hospedagens/minhas-propriedades');
      const listaApi = response.data || [];
      await this.salvarHospedagensLocais(listaApi);
      return { dados: listaApi, origem: 'servidor' };
    } catch (error) {
      // Fallback offline-first
      const listaLocal = await this.obterHospedagensLocais();
      return { dados: listaLocal, origem: 'cache_offline', erro: extrairMensagemErro(error) };
    }
  },

  /**
   * Busca acomodação individual por ID.
   */
  async buscarHospedagem(id) {
    try {
      const response = await api.get(`/gestao-hospedagens/${id}`);
      return { dados: response.data, origem: 'servidor' };
    } catch (error) {
      const locais = await this.obterHospedagensLocais();
      const encontrada = locais.find((h) => String(h.id) === String(id));
      if (encontrada) {
        return { dados: encontrada, origem: 'cache_offline' };
      }
      throw new Error(extrairMensagemErro(error));
    }
  },

  /**
   * Cadastra nova acomodação.
   */
  async criarHospedagem(dados) {
    try {
      const response = await api.post('/gestao-hospedagens', dados);
      const nova = response.data;
      
      // Atualiza o cache local
      const lista = await this.obterHospedagensLocais();
      lista.unshift(nova);
      await this.salvarHospedagensLocais(lista);

      return { dados: nova, origem: 'servidor' };
    } catch (error) {
      if (!error.response || error.code === 'ERR_NETWORK') {
        const lista = await this.obterHospedagensLocais();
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
          status: 'PUBLICADO',
          fotoCapa:
            fotosLista[0]?.url ||
            'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80',
          fotos: fotosLista,
          criadoEm: new Date().toISOString(),
          atualizadoEm: new Date().toISOString(),
          pendenteSincronizacao: true,
        };

        lista.unshift(novaHospedagem);
        await this.salvarHospedagensLocais(lista);
        return { dados: novaHospedagem, origem: 'cache_offline' };
      }
      throw new Error(extrairMensagemErro(error));
    }
  },

  /**
   * Atualiza acomodação existente.
   */
  async atualizarHospedagem(id, dados) {
    try {
      const response = await api.put(`/gestao-hospedagens/${id}`, dados);
      const atualizada = response.data;
      
      const lista = await this.obterHospedagensLocais();
      const idx = lista.findIndex((h) => String(h.id) === String(id));
      if (idx !== -1) {
        lista[idx] = { ...lista[idx], ...atualizada };
        await this.salvarHospedagensLocais(lista);
      }
      return { dados: atualizada, origem: 'servidor' };
    } catch (error) {
      if (!error.response || error.code === 'ERR_NETWORK') {
        const lista = await this.obterHospedagensLocais();
        const idx = lista.findIndex((h) => String(h.id) === String(id));
        if (idx !== -1) {
          lista[idx] = {
            ...lista[idx],
            ...dados,
            atualizadoEm: new Date().toISOString(),
            pendenteSincronizacao: true,
          };
          await this.salvarHospedagensLocais(lista);
          return { dados: lista[idx], origem: 'cache_offline' };
        }
      }
      throw new Error(extrairMensagemErro(error));
    }
  },

  /**
   * Alterna rapidamente o status da acomodação entre PUBLICADO e PAUSADO.
   */
  async alternarStatus(id, statusAtual) {
    const novoStatus = statusAtual === 'PUBLICADO' ? 'PAUSADO' : 'PUBLICADO';
    const lista = await this.obterHospedagensLocais();
    const item = lista.find((h) => String(h.id) === String(id));
    
    return await this.atualizarHospedagem(id, {
      titulo: item ? item.titulo : 'Acomodação',
      descricao: item ? item.descricao : '',
      capacidadeHospedes: item ? item.capacidadeHospedes : 2,
      precoPorNoite: item ? item.precoPorNoite : 100.0,
      status: novoStatus,
    });
  },

  /**
   * Exclusão lógica (Soft Delete).
   */
  async excluirHospedagem(id) {
    try {
      await api.delete(`/gestao-hospedagens/${id}`);
      
      const lista = await this.obterHospedagensLocais();
      const filtrada = lista.filter((h) => String(h.id) !== String(id));
      await this.salvarHospedagensLocais(filtrada);
      return { sucesso: true, origem: 'servidor' };
    } catch (error) {
      if (!error.response || error.code === 'ERR_NETWORK') {
        const lista = await this.obterHospedagensLocais();
        const idx = lista.findIndex((h) => String(h.id) === String(id));
        if (idx !== -1) {
          lista[idx].status = 'EXCLUIDO';
          await this.salvarHospedagensLocais(lista.filter((h) => h.status !== 'EXCLUIDO'));
          return { sucesso: true, origem: 'cache_offline' };
        }
      }
      throw new Error(extrairMensagemErro(error));
    }
  },

  /**
   * Bloqueio manual de intervalo de datas (check-in, check-out, motivo).
   */
  async criarBloqueio(id, dados) {
    try {
      const response = await api.post(`/gestao-hospedagens/${id}/bloqueios`, dados);
      return { dados: response.data, origem: 'servidor' };
    } catch (error) {
      if (!error.response || error.code === 'ERR_NETWORK') {
        return {
          dados: {
            id: Date.now(),
            checkIn: dados.checkIn,
            checkOut: dados.checkOut,
            motivo: dados.motivo,
          },
          origem: 'cache_offline',
        };
      }
      throw new Error(extrairMensagemErro(error));
    }
  },
};

export default gestaoHospedagemService;
