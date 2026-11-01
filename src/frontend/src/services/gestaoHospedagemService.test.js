import { beforeEach, describe, expect, it, vi } from 'vitest'
import api from './api'
import {
  atualizarHospedagem,
  buscarHospedagem,
  criarBloqueio,
  criarHospedagem,
  excluirHospedagem,
  listarMinhasPropriedades
} from './gestaoHospedagemService'

describe('gestaoHospedagemService', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.restoreAllMocks()
  })

  describe('listarMinhasPropriedades', () => {
    it('retorna a lista de acomodações quando a API responde com sucesso', async () => {
      const mockPropriedades = [
        { id: 1, titulo: 'Casa de Praia', precoPorNoite: 450, status: 'PUBLICADO' },
        { id: 2, titulo: 'Apartamento Central', precoPorNoite: 200, status: 'PAUSADO' }
      ]
      vi.spyOn(api, 'get').mockResolvedValueOnce({ data: mockPropriedades })

      const resultado = await listarMinhasPropriedades()

      expect(api.get).toHaveBeenCalledWith('/gestao-hospedagens/minhas-propriedades')
      expect(resultado).toEqual(mockPropriedades)
      expect(resultado).toHaveLength(2)
    })

    it('utiliza fallback do localStorage caso a API esteja indisponível (erro de rede)', async () => {
      const erroRede = new Error('Network Error')
      erroRede.code = 'ERR_NETWORK'
      vi.spyOn(api, 'get').mockRejectedValueOnce(erroRede)

      const resultado = await listarMinhasPropriedades()

      expect(Array.isArray(resultado)).toBe(true)
      expect(resultado.length).toBeGreaterThan(0)
      expect(resultado[0]).toHaveProperty('titulo')
    })

    it('propaga o erro com mensagem detalhada quando a API rejeita com status 500', async () => {
      const erroServidor = {
        response: {
          status: 500,
          data: { mensagem: 'Falha interna no banco de dados.' }
        }
      }
      vi.spyOn(api, 'get').mockRejectedValueOnce(erroServidor)

      await expect(listarMinhasPropriedades()).rejects.toThrow(
        'Falha interna no banco de dados.'
      )
    })
  })

  describe('criarHospedagem', () => {
    const payloadNovaHospedagem = {
      titulo: 'Sítio Recanto Verde',
      descricao: 'Espaço com piscina e churrasqueira.',
      cep: '35400000',
      logradouro: 'Estrada da Mata',
      numero: '100',
      bairro: 'Zona Rural',
      cidade: 'Brumadinho',
      estado: 'MG',
      capacidadeHospedes: 8,
      precoPorNoite: 500,
      fotosUrls: ['https://exemplo.com/foto1.jpg']
    }

    it('envia dados para POST /gestao-hospedagens e retorna a acomodação criada', async () => {
      const respostaApi = { id: 10, ...payloadNovaHospedagem, status: 'PUBLICADO' }
      vi.spyOn(api, 'post').mockResolvedValueOnce({ data: respostaApi })

      const resultado = await criarHospedagem(payloadNovaHospedagem)

      expect(api.post).toHaveBeenCalledWith('/gestao-hospedagens', payloadNovaHospedagem)
      expect(resultado.id).toBe(10)
      expect(resultado.titulo).toBe('Sítio Recanto Verde')
    })

    it('lança erro informativo em resposta 401 (Não autenticado)', async () => {
      const erro401 = { response: { status: 401, data: {} } }
      vi.spyOn(api, 'post').mockRejectedValueOnce(erro401)

      await expect(criarHospedagem(payloadNovaHospedagem)).rejects.toThrow(
        /Faça login como PROPRIETÁRIO/
      )
    })

    it('lança erro informativo em resposta 403 (Acesso proibido)', async () => {
      const erro403 = { response: { status: 403, data: {} } }
      vi.spyOn(api, 'post').mockRejectedValueOnce(erro403)

      await expect(criarHospedagem(payloadNovaHospedagem)).rejects.toThrow(
        /Requer perfil de PROPRIETÁRIO/
      )
    })

    it('agrega erros de validação da API quando recebe 400 com dicionário de erros', async () => {
      const erro400 = {
        response: {
          status: 400,
          data: { errors: { Titulo: 'O título é obrigatório', PrecoPorNoite: 'Valor inválido' } }
        }
      }
      vi.spyOn(api, 'post').mockRejectedValueOnce(erro400)

      await expect(criarHospedagem(payloadNovaHospedagem)).rejects.toThrow(
        /Dados inválidos: Titulo: O título é obrigatório \| PrecoPorNoite: Valor inválido/
      )
    })

    it('salva no fallback local em caso de erro de rede', async () => {
      const erroRede = new Error('Falha de rede')
      erroRede.code = 'ERR_NETWORK'
      vi.spyOn(api, 'post').mockRejectedValueOnce(erroRede)

      const resultado = await criarHospedagem(payloadNovaHospedagem)

      expect(resultado).toBeDefined()
      expect(resultado.titulo).toBe('Sítio Recanto Verde')
      expect(resultado.status).toBe('PUBLICADO')
      expect(resultado.fotos).toHaveLength(1)
    })
  })

  describe('buscarHospedagem', () => {
    it('retorna a acomodação solicitada por ID', async () => {
      const acomodacao = { id: 101, titulo: 'Chalé Suíço', precoPorNoite: 380 }
      vi.spyOn(api, 'get').mockResolvedValueOnce({ data: acomodacao })

      const resultado = await buscarHospedagem(101)

      expect(api.get).toHaveBeenCalledWith('/gestao-hospedagens/101')
      expect(resultado).toEqual(acomodacao)
    })

    it('busca no fallback local se a requisição falhar por rede', async () => {
      const erroRede = new Error('Network Error')
      erroRede.code = 'ERR_NETWORK'
      vi.spyOn(api, 'get').mockRejectedValueOnce(erroRede)

      const resultado = await buscarHospedagem(101)

      expect(resultado.id).toBe(101)
      expect(resultado.titulo).toContain('Chalé Suíço')
    })
  })

  describe('atualizarHospedagem', () => {
    it('envia dados atualizados via PUT e retorna acomodação modificada', async () => {
      const dadosAtualizados = {
        titulo: 'Chalé Suíço Reformado',
        precoPorNoite: 420,
        status: 'PAUSADO'
      }
      vi.spyOn(api, 'put').mockResolvedValueOnce({ data: { id: 101, ...dadosAtualizados } })

      const resultado = await atualizarHospedagem(101, dadosAtualizados)

      expect(api.put).toHaveBeenCalledWith('/gestao-hospedagens/101', dadosAtualizados)
      expect(resultado.titulo).toBe('Chalé Suíço Reformado')
      expect(resultado.status).toBe('PAUSADO')
    })

    it('atualiza o item no fallback local quando estiver offline', async () => {
      const erroRede = new Error('Network Error')
      erroRede.code = 'ERR_NETWORK'
      vi.spyOn(api, 'put').mockRejectedValueOnce(erroRede)

      const resultado = await atualizarHospedagem(101, { titulo: 'Chalé Atualizado Local' })

      expect(resultado.titulo).toBe('Chalé Atualizado Local')
    })
  })

  describe('excluirHospedagem', () => {
    it('envia DELETE /gestao-hospedagens/{id} com sucesso', async () => {
      vi.spyOn(api, 'delete').mockResolvedValueOnce({ data: { success: true } })

      const resultado = await excluirHospedagem(101)

      expect(api.delete).toHaveBeenCalledWith('/gestao-hospedagens/101')
      expect(resultado).toEqual({ success: true })
    })

    it('aplica soft delete localmente quando a API estiver offline', async () => {
      const erroRede = new Error('Network Error')
      erroRede.code = 'ERR_NETWORK'
      vi.spyOn(api, 'delete').mockRejectedValueOnce(erroRede)

      const resultado = await excluirHospedagem(101)

      expect(resultado).toEqual({ success: true })
    })
  })

  describe('criarBloqueio', () => {
    const payloadBloqueio = {
      checkIn: '2026-12-01',
      checkOut: '2026-12-05',
      motivo: 'Manutenção elétrica'
    }

    it('envia bloqueio via POST e retorna registro cadastrado', async () => {
      const respostaApi = { id: 55, ...payloadBloqueio }
      vi.spyOn(api, 'post').mockResolvedValueOnce({ data: respostaApi })

      const resultado = await criarBloqueio(101, payloadBloqueio)

      expect(api.post).toHaveBeenCalledWith('/gestao-hospedagens/101/bloqueios', payloadBloqueio)
      expect(resultado.id).toBe(55)
      expect(resultado.motivo).toBe('Manutenção elétrica')
    })

    it('retorna bloqueio sintetizado localmente quando a rede estiver indisponível', async () => {
      const erroRede = new Error('Network Error')
      erroRede.code = 'ERR_NETWORK'
      vi.spyOn(api, 'post').mockRejectedValueOnce(erroRede)

      const resultado = await criarBloqueio(101, payloadBloqueio)

      expect(resultado.motivo).toBe('Manutenção elétrica')
      expect(resultado).toHaveProperty('id')
    })
  })
})
