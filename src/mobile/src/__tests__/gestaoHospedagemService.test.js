import api from '../services/api';
import gestaoHospedagemService, { DADOS_INICIAIS } from '../services/gestaoHospedagemService';
import mobileStorage from '../services/storage';

jest.mock('../services/api', () => ({
  __esModule: true,
  default: {
    get: jest.fn(),
    post: jest.fn(),
    put: jest.fn(),
    delete: jest.fn(),
  },
  extrairMensagemErro: (error) =>
    error?.message || 'Ocorreu uma falha na comunicação com o servidor.',
}));

describe('gestaoHospedagemService (Mobile)', () => {
  beforeEach(async () => {
    jest.clearAllMocks();
    await mobileStorage.clear();
    await gestaoHospedagemService.salvarHospedagensLocais([...DADOS_INICIAIS]);
  });

  it('deve listar propriedades com sucesso a partir da API', async () => {
    const mockApiResponse = {
      data: [
        {
          id: 201,
          titulo: 'Casa na Praia Remota',
          status: 'PUBLICADO',
          precoPorNoite: 500,
        },
      ],
    };
    api.get.mockResolvedValueOnce(mockApiResponse);

    const resultado = await gestaoHospedagemService.listarMinhasPropriedades();
    expect(resultado.origem).toBe('servidor');
    expect(resultado.dados).toHaveLength(1);
    expect(resultado.dados[0].titulo).toBe('Casa na Praia Remota');
  });

  it('deve fazer fallback resiliente para cache local em caso de perda de conexão (Offline)', async () => {
    api.get.mockRejectedValueOnce({
      code: 'ERR_NETWORK',
      message: 'Network Error',
    });

    const resultado = await gestaoHospedagemService.listarMinhasPropriedades();
    expect(resultado.origem).toBe('cache_offline');
    expect(resultado.dados.length).toBeGreaterThanOrEqual(2);
    expect(resultado.dados[0].titulo).toBe(DADOS_INICIAIS[0].titulo);
  });

  it('deve buscar acomodação por ID no servidor', async () => {
    api.get.mockResolvedValueOnce({
      data: { id: 101, titulo: 'Chalé Suíço', status: 'PUBLICADO' },
    });

    const resultado = await gestaoHospedagemService.buscarHospedagem(101);
    expect(resultado.origem).toBe('servidor');
    expect(resultado.dados.id).toBe(101);
  });

  it('deve criar nova hospedagem e salvar no cache local', async () => {
    const novaAcomodacao = {
      titulo: 'Cabaninha Ecológica na Mata',
      descricao: 'Chalé rústico sustentável',
      cep: '35400000',
      logradouro: 'Estrada da Cachoeira',
      numero: '10',
      bairro: 'Mata',
      cidade: 'Lavras Novas',
      estado: 'MG',
      capacidadeHospedes: 3,
      precoPorNoite: 290.0,
      fotosUrls: ['https://example.com/foto1.jpg'],
    };

    api.post.mockResolvedValueOnce({
      data: {
        id: 301,
        ...novaAcomodacao,
        status: 'PUBLICADO',
      },
    });

    const resultado = await gestaoHospedagemService.criarHospedagem(novaAcomodacao);
    expect(resultado.origem).toBe('servidor');
    expect(resultado.dados.id).toBe(301);

    const locais = await gestaoHospedagemService.obterHospedagensLocais();
    expect(locais.some((h) => h.id === 301)).toBe(true);
  });

  it('deve alternar status da acomodação entre PUBLICADO e PAUSADO', async () => {
    api.put.mockResolvedValueOnce({
      data: {
        id: 101,
        titulo: 'Chalé Suíço com Vista para a Serra da Moeda',
        status: 'PAUSADO',
      },
    });

    const resultado = await gestaoHospedagemService.alternarStatus(101, 'PUBLICADO');
    expect(resultado.dados.status).toBe('PAUSADO');
  });

  it('deve excluir acomodação (soft delete) com sucesso', async () => {
    api.delete.mockResolvedValueOnce({ data: {} });

    const resultado = await gestaoHospedagemService.excluirHospedagem(101);
    expect(resultado.sucesso).toBe(true);

    const locais = await gestaoHospedagemService.obterHospedagensLocais();
    expect(locais.some((h) => h.id === 101)).toBe(false);
  });

  it('deve registrar bloqueio de datas na agenda', async () => {
    const bloqueio = {
      checkIn: '2026-12-01T00:00:00Z',
      checkOut: '2026-12-05T00:00:00Z',
      motivo: 'Reforma do piso',
    };

    api.post.mockResolvedValueOnce({
      data: {
        id: 501,
        ...bloqueio,
      },
    });

    const resultado = await gestaoHospedagemService.criarBloqueio(101, bloqueio);
    expect(resultado.origem).toBe('servidor');
    expect(resultado.dados.id).toBe(501);
  });
});
