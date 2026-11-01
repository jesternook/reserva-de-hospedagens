import { useState, useEffect, useRef } from 'react'
import {
  criarHospedagem,
  atualizarHospedagem,
  buscarHospedagem
} from '../services/gestaoHospedagemService'
import {
  BuildingIcon,
  ImageIcon,
  MapPinIcon,
  UploadCloudIcon,
  LinkIcon,
  SparklesIcon,
  StarIcon,
  XIcon,
  AlertTriangleIcon
} from './Icons'

export default function HospedagemFormModal({ hospedagem, isOpen, onClose, onSuccess }) {
  const isEditing = Boolean(hospedagem)
  const fileInputRef = useRef(null)

  const [formData, setFormData] = useState({
    titulo: '',
    descricao: '',
    cep: '',
    logradouro: '',
    numero: '',
    complemento: '',
    bairro: '',
    cidade: '',
    estado: '',
    capacidadeHospedes: 1,
    precoPorNoite: '',
    status: 'PUBLICADO',
    fotosUrls: []
  })

  const [novaFotoUrl, setNovaFotoUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [carregandoDetalhes, setCarregandoDetalhes] = useState(false)
  const [erro, setErro] = useState('')
  const [avisoFoto, setAvisoFoto] = useState('')
  const [prevHospedagemId, setPrevHospedagemId] = useState(hospedagem?.id)

  if (hospedagem?.id !== prevHospedagemId) {
    setPrevHospedagemId(hospedagem?.id)
    if (hospedagem?.id) {
      setCarregandoDetalhes(true)
    } else {
      setFormData({
        titulo: '',
        descricao: '',
        cep: '',
        logradouro: '',
        numero: '',
        complemento: '',
        bairro: '',
        cidade: '',
        estado: '',
        capacidadeHospedes: 1,
        precoPorNoite: '',
        status: 'PUBLICADO',
        fotosUrls: []
      })
      setNovaFotoUrl('')
      setErro('')
      setAvisoFoto('')
    }
  }

  useEffect(() => {
    if (!isOpen || !hospedagem?.id) return

    let ativo = true
    buscarHospedagem(hospedagem.id)
      .then((dados) => {
        if (!ativo) return
        setFormData({
          titulo: dados.titulo || '',
          descricao: dados.descricao || '',
          cep: dados.cep || '',
          logradouro: dados.logradouro || '',
          numero: dados.numero || '',
          complemento: dados.complemento || '',
          bairro: dados.bairro || '',
          cidade: dados.cidade || '',
          estado: dados.estado || '',
          capacidadeHospedes: dados.capacidadeHospedes || 1,
          precoPorNoite: dados.precoPorNoite || '',
          status: dados.status || 'PUBLICADO',
          fotosUrls: dados.fotos ? dados.fotos.map((f) => f.url) : []
        })
      })
      .catch(() => {
        if (!ativo) return
        setFormData({
          titulo: hospedagem.titulo || '',
          descricao: hospedagem.descricao || '',
          cep: hospedagem.cep || '',
          logradouro: hospedagem.logradouro || '',
          numero: hospedagem.numero || '',
          complemento: hospedagem.complemento || '',
          bairro: hospedagem.bairro || '',
          cidade: hospedagem.cidade || '',
          estado: hospedagem.estado || '',
          capacidadeHospedes: hospedagem.capacidadeHospedes || 1,
          precoPorNoite: hospedagem.precoPorNoite || '',
          status: hospedagem.status || 'PUBLICADO',
          fotosUrls: hospedagem.fotoCapa ? [hospedagem.fotoCapa] : []
        })
      })
      .finally(() => {
        if (ativo) setCarregandoDetalhes(false)
      })

    return () => {
      ativo = false
    }
  }, [hospedagem, isOpen])

  if (!isOpen) return null

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  // 1. ADICIONAR POR URL DIGITADA
  const handleAdicionarFotoPorUrl = () => {
    setAvisoFoto('')
    if (!novaFotoUrl.trim()) {
      setAvisoFoto('Digite ou cole o link da foto antes de clicar em adicionar.')
      return
    }

    setFormData((prev) => ({
      ...prev,
      fotosUrls: [...prev.fotosUrls, novaFotoUrl.trim()]
    }))
    setNovaFotoUrl('')
  }

  // 2. ADICIONAR POR UPLOAD DE ARQUIVO
  const handleUploadArquivos = (e) => {
    setAvisoFoto('')
    const files = Array.from(e.target.files || [])
    if (files.length === 0) return

    files.forEach((file) => {
      const reader = new FileReader()
      reader.onload = (event) => {
        const base64Url = event.target.result
        setFormData((prev) => ({
          ...prev,
          fotosUrls: [...prev.fotosUrls, base64Url]
        }))
      }
      reader.readAsDataURL(file)
    })

    e.target.value = ''
  }

  // 3. REMOVER FOTO DA LISTA
  const handleRemoverFoto = (index) => {
    setFormData((prev) => ({
      ...prev,
      fotosUrls: prev.fotosUrls.filter((_, i) => i !== index)
    }))
  }

  // 4. INSERIR FOTOS DE EXEMPLO
  const fotosExemplo = [
    'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80'
  ]

  const handleInserirFotosExemplo = () => {
    setAvisoFoto('')
    setFormData((prev) => ({
      ...prev,
      fotosUrls: [...new Set([...prev.fotosUrls, ...fotosExemplo])]
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErro('')
    setAvisoFoto('')

    if (!formData.titulo.trim() || formData.titulo.length < 5) {
      setErro('O título deve ter entre 5 e 100 caracteres.')
      return
    }

    if (Number(formData.capacidadeHospedes) < 1) {
      setErro('A capacidade mínima é de 1 hóspede.')
      return
    }

    if (Number(formData.precoPorNoite) <= 0) {
      setErro('O preço da diária deve ser superior a zero.')
      return
    }

    // Validação de limite da coluna Url da tabela hospedagem_fotos (nvarchar(500))
    const fotoExcedendoLimite = formData.fotosUrls.find((url) => url.length > 500)
    if (fotoExcedendoLimite) {
      setErro(
        'A imagem anexada está em formato Base64 longo (' +
          fotoExcedendoLimite.length +
          ' caracteres), excedendo o limite de 500 caracteres da coluna "Url" do banco de dados. Utilize links diretos de imagens na web (ex: https://...) ou clique no botão "Fotos de Demonstração".'
      )
      return
    }

    setLoading(true)

    try {
      if (isEditing) {
        await atualizarHospedagem(hospedagem.id, {
          titulo: formData.titulo,
          descricao: formData.descricao,
          capacidadeHospedes: parseInt(formData.capacidadeHospedes, 10),
          precoPorNoite: parseFloat(formData.precoPorNoite),
          status: formData.status
        })
        onSuccess('Hospedagem atualizada com sucesso!')
      } else {
        const cepLimpo = formData.cep.replace(/\D/g, '')
        if (cepLimpo.length !== 8) {
          setErro('O CEP deve conter exatamente 8 dígitos numéricos.')
          setLoading(false)
          return
        }
        if (!formData.logradouro.trim() || !formData.numero.trim() || !formData.cidade.trim() || !formData.estado.trim()) {
          setErro('Preencha os campos obrigatórios de endereço (Logradouro, Número, Bairro, Cidade e UF).')
          setLoading(false)
          return
        }

        const payload = {
          titulo: formData.titulo,
          descricao: formData.descricao,
          cep: cepLimpo,
          logradouro: formData.logradouro,
          numero: formData.numero,
          complemento: formData.complemento ? formData.complemento.trim() : null,
          bairro: formData.bairro,
          cidade: formData.cidade,
          estado: formData.estado.toUpperCase().trim(),
          capacidadeHospedes: parseInt(formData.capacidadeHospedes, 10),
          precoPorNoite: parseFloat(formData.precoPorNoite),
          fotosUrls: formData.fotosUrls.length > 0 ? formData.fotosUrls : null
        }

        await criarHospedagem(payload)
        onSuccess('Nova acomodação cadastrada com sucesso!')
      }
      onClose()
    } catch (err) {
      setErro(err.message || 'Erro ao submeter os dados para a API.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-container modal-container-lg" onClick={(e) => e.stopPropagation()}>
        {/* CABEÇALHO DO MODAL */}
        <div className="modal-header">
          <div>
            <h3>{isEditing ? 'Editar Acomodação' : 'Cadastrar Nova Acomodação'}</h3>
            <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)', marginTop: '0.2rem' }}>
              {isEditing
                ? 'Atualize os dados principais, valores de diária e disponibilidade da sua propriedade.'
                : 'Preencha as informações do imóvel, adicione fotos e configure a localização para publicar.'}
            </p>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Fechar modal">
            <XIcon size={18} />
          </button>
        </div>

        {carregandoDetalhes ? (
          <div style={{ textAlign: 'center', padding: '3.5rem 1rem', color: 'var(--color-text-muted)' }}>
            Carregando informações da acomodação...
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              {erro && (
                <div className="alert alert-danger" role="alert">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <AlertTriangleIcon size={18} />
                    <span>{erro}</span>
                  </div>
                  <button
                    type="button"
                    className="modal-close"
                    onClick={() => setErro('')}
                    aria-label="Fechar erro"
                  >
                    <XIcon size={16} />
                  </button>
                </div>
              )}

              {/* SEÇÃO 1: DADOS BÁSICOS */}
              <h4 className="form-section-title">
                <BuildingIcon size={18} />
                <span>Informações Gerais da Propriedade</span>
              </h4>

              <div className="form-group">
                <label className="form-label">
                  Título da Acomodação <span className="required">*</span>
                </label>
                <input
                  type="text"
                  name="titulo"
                  className="form-control"
                  placeholder="Ex: Chalé na Serra com Vista Panorâmica e Lareira"
                  value={formData.titulo}
                  onChange={handleChange}
                  required
                  minLength={5}
                  maxLength={100}
                />
                <span className="form-hint">Mínimo de 5 e máximo de 100 caracteres.</span>
              </div>

              <div className="form-group">
                <label className="form-label">Descrição Completa</label>
                <textarea
                  name="descricao"
                  className="form-control"
                  placeholder="Descreva o espaço, comodidades (Wi-Fi, piscina, ar-condicionado), regras e pontos de interesse próximos..."
                  value={formData.descricao}
                  onChange={handleChange}
                  maxLength={500}
                  rows={3}
                />
                <span className="form-hint">{formData.descricao.length}/500 caracteres.</span>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">
                    Capacidade Máxima <span className="required">*</span>
                  </label>
                  <input
                    type="number"
                    name="capacidadeHospedes"
                    className="form-control"
                    min={1}
                    value={formData.capacidadeHospedes}
                    onChange={handleChange}
                    required
                  />
                  <span className="form-hint">Quantidade de hóspedes.</span>
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Preço por Noite (R$) <span className="required">*</span>
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0.01"
                    name="precoPorNoite"
                    className="form-control tabular-nums"
                    placeholder="250,00"
                    value={formData.precoPorNoite}
                    onChange={handleChange}
                    required
                  />
                  <span className="form-hint">Valor cobrado por diária.</span>
                </div>

                {isEditing && (
                  <div className="form-group">
                    <label className="form-label">Status de Publicação</label>
                    <select
                      name="status"
                      className="form-control"
                      value={formData.status}
                      onChange={handleChange}
                    >
                      <option value="PUBLICADO">Publicado (Visível nas buscas)</option>
                      <option value="PAUSADO">Pausado (Oculto temporariamente)</option>
                    </select>
                    <span className="form-hint">Controle de exibição pública.</span>
                  </div>
                )}
              </div>

              {/* SEÇÃO 2: ÁREA DE FOTOS */}
              <h4 className="form-section-title">
                <ImageIcon size={18} />
                <span>Galeria de Fotos do Imóvel</span>
              </h4>

              <div className="photo-uploader-box">
                <div className="photo-uploader-header">
                  <div className="photo-uploader-title">
                    <span>Fotos Carregadas ({formData.fotosUrls.length})</span>
                  </div>

                  <div className="photo-uploader-actions">
                    <input
                      type="file"
                      ref={fileInputRef}
                      style={{ display: 'none' }}
                      accept="image/*"
                      multiple
                      onChange={handleUploadArquivos}
                    />
                    <button
                      type="button"
                      className="btn btn-sm btn-outline"
                      onClick={() => fileInputRef.current?.click()}
                      title="Escolher fotos do dispositivo"
                    >
                      <UploadCloudIcon size={14} />
                      <span>Upload de Arquivo</span>
                    </button>

                    <button
                      type="button"
                      className="btn btn-sm btn-outline"
                      onClick={handleInserirFotosExemplo}
                      title="Inserir imagens de demonstração"
                    >
                      <SparklesIcon size={14} />
                      <span>Fotos de Demonstração</span>
                    </button>
                  </div>
                </div>

                <div className="photo-url-row">
                  <input
                    type="url"
                    className="form-control"
                    placeholder="Ou cole a URL direta da imagem (ex: https://images.unsplash.com/...)"
                    value={novaFotoUrl}
                    onChange={(e) => {
                      setNovaFotoUrl(e.target.value)
                      if (avisoFoto) setAvisoFoto('')
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault()
                        handleAdicionarFotoPorUrl()
                      }
                    }}
                  />
                  <button
                    type="button"
                    className="btn btn-sm btn-secondary"
                    onClick={handleAdicionarFotoPorUrl}
                    style={{ whiteSpace: 'nowrap' }}
                  >
                    <LinkIcon size={14} />
                    <span>Adicionar Link</span>
                  </button>
                </div>

                {avisoFoto && (
                  <div style={{ color: 'var(--color-warning)', fontSize: 'var(--font-size-xs)', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.35rem', fontWeight: 600 }}>
                    <AlertTriangleIcon size={14} />
                    <span>{avisoFoto}</span>
                  </div>
                )}

                {/* GRADE DE MINIATURAS */}
                {formData.fotosUrls.length > 0 ? (
                  <div className="photo-thumbnails-grid">
                    {formData.fotosUrls.map((url, idx) => (
                      <div
                        key={idx}
                        className={`photo-thumb-card ${idx === 0 ? 'is-cover' : ''}`}
                      >
                        <img
                          src={url}
                          alt={`Foto ${idx + 1}`}
                          className="photo-thumb-img"
                          onError={(e) => {
                            e.target.src =
                              'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=300&q=80'
                          }}
                        />
                        {idx === 0 && (
                          <span className="photo-cover-badge">
                            <StarIcon size={10} />
                            <span>Capa</span>
                          </span>
                        )}
                        <button
                          type="button"
                          className="photo-remove-btn"
                          onClick={() => handleRemoverFoto(idx)}
                          title="Remover foto"
                          aria-label="Remover foto"
                        >
                          <XIcon size={12} />
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="photo-empty-placeholder">
                    Nenhuma foto anexada no momento. Faça upload de arquivos ou adicione links de demonstração.
                  </div>
                )}
              </div>

              {/* SEÇÃO 3: LOCALIZAÇÃO E ENDEREÇO (APENAS CADASTRO) */}
              {!isEditing && (
                <>
                  <h4 className="form-section-title">
                    <MapPinIcon size={18} />
                    <span>Localização e Endereço do Imóvel</span>
                  </h4>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">
                        CEP (8 dígitos) <span className="required">*</span>
                      </label>
                      <input
                        type="text"
                        name="cep"
                        className="form-control"
                        placeholder="30130010"
                        maxLength={8}
                        value={formData.cep}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="form-group" style={{ gridColumn: 'span 2' }}>
                      <label className="form-label">
                        Logradouro <span className="required">*</span>
                      </label>
                      <input
                        type="text"
                        name="logradouro"
                        className="form-control"
                        placeholder="Ex: Avenida Afonso Pena"
                        value={formData.logradouro}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">
                        Número <span className="required">*</span>
                      </label>
                      <input
                        type="text"
                        name="numero"
                        className="form-control"
                        placeholder="1500"
                        value={formData.numero}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Complemento</label>
                      <input
                        type="text"
                        name="complemento"
                        className="form-control"
                        placeholder="Apto 302, Bloco 1"
                        value={formData.complemento}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">
                        Bairro <span className="required">*</span>
                      </label>
                      <input
                        type="text"
                        name="bairro"
                        className="form-control"
                        placeholder="Funcionários"
                        value={formData.bairro}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">
                        Cidade <span className="required">*</span>
                      </label>
                      <input
                        type="text"
                        name="cidade"
                        className="form-control"
                        placeholder="Belo Horizonte"
                        value={formData.cidade}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">
                        Estado (UF) <span className="required">*</span>
                      </label>
                      <input
                        type="text"
                        name="estado"
                        className="form-control"
                        placeholder="MG"
                        maxLength={2}
                        value={formData.estado}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* RODAPÉ DO MODAL */}
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-outline"
                onClick={onClose}
                disabled={loading}
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
              >
                {loading
                  ? 'Salvando...'
                  : isEditing
                  ? 'Salvar Alterações'
                  : 'Cadastrar Acomodação'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
