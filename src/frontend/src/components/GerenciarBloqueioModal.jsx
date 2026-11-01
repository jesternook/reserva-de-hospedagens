import { useState } from 'react'
import { criarBloqueio } from '../services/gestaoHospedagemService'
import { CalendarIcon, XIcon, AlertTriangleIcon } from './Icons'

export default function GerenciarBloqueioModal({
  hospedagem,
  listaHospedagens = [],
  isOpen,
  onClose,
  onSuccess
}) {
  const defaultId = hospedagem?.id
    ? String(hospedagem.id)
    : (listaHospedagens.length > 0 ? String(listaHospedagens[0].id) : '')

  const [hospedagemSelecionadaId, setHospedagemSelecionadaId] = useState(defaultId)
  const [dataInicio, setDataInicio] = useState('')
  const [dataFim, setDataFim] = useState('')
  const [motivo, setMotivo] = useState('')
  const [loading, setLoading] = useState(false)
  const [erro, setErro] = useState('')
  const [bloqueiosRecentes, setBloqueiosRecentes] = useState([])
  const [prevHospedagemId, setPrevHospedagemId] = useState(hospedagem?.id)

  if (hospedagem?.id !== prevHospedagemId) {
    setPrevHospedagemId(hospedagem?.id)
    setHospedagemSelecionadaId(defaultId)
    setErro('')
  }

  if (!isOpen) return null

  const acomodacaoAlvo = hospedagem
    ? hospedagem
    : listaHospedagens.find((h) => String(h.id) === String(hospedagemSelecionadaId))

  const handleSalvarBloqueio = async (e) => {
    e.preventDefault()
    setErro('')

    const targetId = hospedagem?.id || hospedagemSelecionadaId
    if (!targetId) {
      setErro('Selecione uma acomodação para aplicar o bloqueio.')
      return
    }

    if (!dataInicio || !dataFim) {
      setErro('Informe as datas de início e término do período de bloqueio.')
      return
    }

    const dInicio = new Date(dataInicio)
    const dFim = new Date(dataFim)

    if (dFim <= dInicio) {
      setErro('A data de término deve ser posterior à data de início.')
      return
    }

    setLoading(true)

    try {
      const payload = {
        dataInicio,
        dataFim,
        motivo: motivo.trim() || 'Bloqueio de agenda pelo proprietário'
      }

      const resposta = await criarBloqueio(targetId, payload)
      const tituloAlvo = acomodacaoAlvo?.titulo || `Acomodação #${targetId}`

      setBloqueiosRecentes((prev) => [
        {
          id: resposta?.id || Date.now(),
          hospedagemTitulo: tituloAlvo,
          checkIn: dataInicio,
          checkOut: dataFim,
          motivo: payload.motivo
        },
        ...prev
      ])

      onSuccess(`Período bloqueado com sucesso na agenda de "${tituloAlvo}"!`)
      setDataInicio('')
      setDataFim('')
      setMotivo('')
    } catch (err) {
      setErro(err.message || 'Erro ao registrar bloqueio de datas na agenda.')
    } finally {
      setLoading(false)
    }
  }

  const formatarDataBr = (dataStr) => {
    if (!dataStr) return ''
    const partes = dataStr.split('T')[0].split('-')
    if (partes.length === 3) {
      return `${partes[2]}/${partes[1]}/${partes[0]}`
    }
    return dataStr
  }

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{ color: 'var(--color-primary)' }}>
                <CalendarIcon size={20} />
              </div>
              <h3>Bloqueio de Datas na Agenda</h3>
            </div>
            <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)', marginTop: '0.2rem' }}>
              Reserve intervalos indisponíveis para manutenção, reformas ou uso pessoal.
            </p>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Fechar">
            <XIcon size={18} />
          </button>
        </div>

        <form onSubmit={handleSalvarBloqueio}>
          <div className="modal-body">
            {erro && (
              <div className="alert alert-danger" role="alert">
                <AlertTriangleIcon size={18} />
                <span>{erro}</span>
              </div>
            )}

            {/* SELETOR DE ACOMODAÇÃO */}
            {!hospedagem && (
              <div className="form-group">
                <label className="form-label">
                  Selecione a Acomodação <span className="required">*</span>
                </label>
                {listaHospedagens.length > 0 ? (
                  <select
                    className="form-control"
                    value={hospedagemSelecionadaId}
                    onChange={(e) => setHospedagemSelecionadaId(e.target.value)}
                    required
                  >
                    {listaHospedagens.map((h) => (
                      <option key={h.id} value={h.id}>
                        {h.titulo} ({h.cidade ? `${h.cidade}/${h.estado}` : 'Sem localização'})
                      </option>
                    ))}
                  </select>
                ) : (
                  <div>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Informe o identificador da acomodação"
                      value={hospedagemSelecionadaId}
                      onChange={(e) => setHospedagemSelecionadaId(e.target.value)}
                      required
                    />
                  </div>
                )}
              </div>
            )}

            {hospedagem && (
              <div
                style={{
                  padding: '0.75rem 1rem',
                  backgroundColor: 'var(--color-bg-app)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-md)',
                  marginBottom: '1rem',
                  fontSize: 'var(--font-size-sm)'
                }}
              >
                <span style={{ color: 'var(--color-text-muted)' }}>Acomodação: </span>
                <strong>{hospedagem.titulo}</strong>
              </div>
            )}

            {/* CAMPOS DE DATAS */}
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">
                  Data de Início do Bloqueio <span className="required">*</span>
                </label>
                <input
                  type="date"
                  className="form-control"
                  value={dataInicio}
                  onChange={(e) => setDataInicio(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  Data de Término <span className="required">*</span>
                </label>
                <input
                  type="date"
                  className="form-control"
                  value={dataFim}
                  onChange={(e) => setDataFim(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* MOTIVO */}
            <div className="form-group">
              <label className="form-label">Motivo do Bloqueio</label>
              <input
                type="text"
                className="form-control"
                placeholder="Ex: Reforma da área externa, pintura, manutenção elétrica"
                maxLength={100}
                value={motivo}
                onChange={(e) => setMotivo(e.target.value)}
              />
              <span className="form-hint">Opcional. Até 100 caracteres.</span>
            </div>

            {/* HISTÓRICO DE BLOQUEIOS RECENTES NA SESSÃO */}
            {bloqueiosRecentes.length > 0 && (
              <div style={{ marginTop: '1.25rem', borderTop: '1px solid var(--color-border)', paddingTop: '0.75rem' }}>
                <span style={{ fontSize: 'var(--font-size-xs)', fontWeight: 600, color: 'var(--color-primary)' }}>
                  Bloqueios Registrados nesta Sessão ({bloqueiosRecentes.length}):
                </span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem', marginTop: '0.5rem' }}>
                  {bloqueiosRecentes.map((b, idx) => (
                    <div
                      key={idx}
                      style={{
                        padding: '0.5rem 0.75rem',
                        backgroundColor: 'var(--color-bg-app)',
                        borderRadius: 'var(--radius-sm)',
                        fontSize: 'var(--font-size-xs)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                      }}
                    >
                      <div>
                        <strong>{b.hospedagemTitulo}</strong>: {formatarDataBr(b.checkIn)} até {formatarDataBr(b.checkOut)}
                      </div>
                      <span className="badge badge-warning">{b.motivo}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-outline" onClick={onClose} disabled={loading}>
              Concluir
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Salvando...' : 'Confirmar Bloqueio na Agenda'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
