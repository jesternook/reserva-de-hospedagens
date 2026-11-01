import { useState, useEffect } from 'react'
import { buscarHospedagem } from '../services/gestaoHospedagemService'
import {
  EyeIcon,
  UsersIcon,
  MapPinIcon,
  StarIcon,
  XIcon,
  AlertTriangleIcon,
  ImageIcon
} from './Icons'

export default function DetalhesHospedagemModal({ hospedagemId, isOpen, onClose }) {
  const [detalhes, setDetalhes] = useState(null)
  const [loading, setLoading] = useState(true)
  const [erro, setErro] = useState('')
  const [prevId, setPrevId] = useState(hospedagemId)

  if (hospedagemId !== prevId) {
    setPrevId(hospedagemId)
    setDetalhes(null)
    setLoading(true)
    setErro('')
  }

  useEffect(() => {
    if (!isOpen || !hospedagemId) return

    let ativo = true

    buscarHospedagem(hospedagemId)
      .then((dados) => {
        if (ativo) {
          setDetalhes(dados)
          setLoading(false)
        }
      })
      .catch((err) => {
        if (ativo) {
          setErro(err.message || 'Erro ao carregar detalhes completos da acomodação.')
          setLoading(false)
        }
      })

    return () => {
      ativo = false
    }
  }, [isOpen, hospedagemId])

  if (!isOpen) return null

  const formatarPreco = (valor) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(valor || 0)
  }

  const formatarData = (dataIso) => {
    if (!dataIso) return '-'
    return new Date(dataIso).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-container modal-container-lg" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{ color: 'var(--color-primary)' }}>
                <EyeIcon size={20} />
              </div>
              <h3>Detalhes da Acomodação</h3>
            </div>
            <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)', marginTop: '0.2rem' }}>
              Visualização cadastral completa e galeria de fotos do anúncio.
            </p>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Fechar">
            <XIcon size={18} />
          </button>
        </div>

        <div className="modal-body">
          {loading && (
            <div style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--color-text-muted)' }}>
              Carregando dados da acomodação...
            </div>
          )}

          {erro && (
            <div className="alert alert-danger" role="alert">
              <AlertTriangleIcon size={18} />
              <span>{erro}</span>
            </div>
          )}

          {!loading && !erro && detalhes && (
            <div>
              {/* STATUS E CABEÇALHO */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '1.25rem',
                  paddingBottom: '0.75rem',
                  borderBottom: '1px solid var(--color-border)'
                }}
              >
                <div>
                  <h4 style={{ fontSize: 'var(--font-size-xl)', color: 'var(--color-text-main)', fontWeight: 700 }}>
                    {detalhes.titulo}
                  </h4>
                  <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>
                    Código de Registro: #{detalhes.id}
                  </span>
                </div>
                <span
                  className={`badge ${
                    detalhes.status === 'PUBLICADO'
                      ? 'badge-success'
                      : detalhes.status === 'PAUSADO'
                      ? 'badge-warning'
                      : 'badge-danger'
                  }`}
                >
                  {detalhes.status === 'PUBLICADO' ? 'Publicado' : detalhes.status === 'PAUSADO' ? 'Pausado' : 'Excluído'}
                </span>
              </div>

              {/* FOTOS / GALERIA */}
              {detalhes.fotos && detalhes.fotos.length > 0 && (
                <div style={{ marginBottom: '1.5rem' }}>
                  <label className="form-label" style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <ImageIcon size={16} />
                    <span>Galeria de Imagens ({detalhes.fotos.length})</span>
                  </label>
                  <div className="photo-thumbnails-grid">
                    {detalhes.fotos.map((foto, idx) => (
                      <div
                        key={foto.id || idx}
                        className={`photo-thumb-card ${foto.isCapa ? 'is-cover' : ''}`}
                        style={{ height: '90px' }}
                      >
                        <img
                          src={foto.url}
                          alt={`Foto ${idx + 1}`}
                          className="photo-thumb-img"
                          onError={(e) => {
                            e.target.src =
                              'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=300&q=80'
                          }}
                        />
                        {foto.isCapa && (
                          <span className="photo-cover-badge">
                            <StarIcon size={10} />
                            <span>Capa</span>
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* DESCRIÇÃO */}
              <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                <label className="form-label">Descrição Cadastrada</label>
                <div
                  style={{
                    backgroundColor: 'var(--color-bg-app)',
                    padding: '1rem',
                    borderRadius: 'var(--radius-md)',
                    fontSize: 'var(--font-size-sm)',
                    color: 'var(--color-text-main)',
                    lineHeight: 1.5,
                    border: '1px solid var(--color-border)'
                  }}
                >
                  {detalhes.descricao || 'Nenhuma descrição detalhada informada.'}
                </div>
              </div>

              {/* DADOS COMERCIAIS */}
              <div className="form-row" style={{ marginBottom: '1.5rem' }}>
                <div className="card" style={{ padding: '1rem' }}>
                  <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>
                    Diária Cadastrada
                  </span>
                  <div className="tabular-nums" style={{ fontSize: 'var(--font-size-xl)', fontWeight: 800, color: 'var(--color-primary)', marginTop: '0.25rem' }}>
                    {formatarPreco(detalhes.precoPorNoite)}
                  </div>
                </div>

                <div className="card" style={{ padding: '1rem' }}>
                  <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>
                    Capacidade de Acomodação
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: 'var(--font-size-xl)', fontWeight: 700, color: 'var(--color-text-main)', marginTop: '0.25rem' }}>
                    <UsersIcon size={20} />
                    <span>{detalhes.capacidadeHospedes} hóspede{detalhes.capacidadeHospedes > 1 ? 's' : ''}</span>
                  </div>
                </div>
              </div>

              {/* ENDEREÇO COMPLETO */}
              <div
                style={{
                  backgroundColor: 'var(--color-bg-app)',
                  padding: '1.25rem',
                  borderRadius: 'var(--radius-lg)',
                  border: '1px solid var(--color-border)',
                  marginBottom: '1.5rem'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--color-primary)', fontWeight: 700, marginBottom: '0.5rem', fontSize: 'var(--font-size-sm)' }}>
                  <MapPinIcon size={16} />
                  <span>Localização e Endereço</span>
                </div>
                <p style={{ fontSize: 'var(--font-size-sm)', margin: '0 0 0.25rem' }}>
                  <strong>Logradouro:</strong> {detalhes.logradouro}, Nº {detalhes.numero}{' '}
                  {detalhes.complemento ? `(${detalhes.complemento})` : ''}
                </p>
                <p style={{ fontSize: 'var(--font-size-sm)', margin: '0 0 0.25rem' }}>
                  <strong>Bairro:</strong> {detalhes.bairro} · <strong>CEP:</strong> {detalhes.cep}
                </p>
                <p style={{ fontSize: 'var(--font-size-sm)', margin: 0 }}>
                  <strong>Cidade/UF:</strong> {detalhes.cidade} - {detalhes.estado}
                </p>
              </div>

              {/* AUDITORIA */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: 'var(--font-size-xs)',
                  color: 'var(--color-text-subtle)',
                  paddingTop: '0.75rem',
                  borderTop: '1px solid var(--color-border)'
                }}
              >
                <span>Cadastrado em: {formatarData(detalhes.criadoEm)}</span>
                <span>Última atualização: {formatarData(detalhes.atualizadoEm)}</span>
              </div>
            </div>
          )}
        </div>

        <div className="modal-footer">
          <button type="button" className="btn btn-primary" onClick={onClose}>
            Fechar
          </button>
        </div>
      </div>
    </div>
  )
}
