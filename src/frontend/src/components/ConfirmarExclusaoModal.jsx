import { useState } from 'react'
import { excluirHospedagem } from '../services/gestaoHospedagemService'
import { TrashIcon, XIcon, AlertTriangleIcon } from './Icons'

export default function ConfirmarExclusaoModal({ hospedagem, isOpen, onClose, onSuccess }) {
  const [loading, setLoading] = useState(false)
  const [erro, setErro] = useState('')

  if (!isOpen || !hospedagem) return null

  const handleConfirmar = async () => {
    setLoading(true)
    setErro('')

    try {
      await excluirHospedagem(hospedagem.id)
      onSuccess(`Acomodação "${hospedagem.titulo}" excluída com sucesso!`)
      onClose()
    } catch (err) {
      setErro(err.message || 'Erro ao tentar excluir a acomodação.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ color: 'var(--color-danger)', display: 'flex', alignItems: 'center' }}>
              <TrashIcon size={20} />
            </div>
            <h3 style={{ color: 'var(--color-danger)' }}>Excluir Acomodação</h3>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Fechar">
            <XIcon size={18} />
          </button>
        </div>

        <div className="modal-body">
          {erro && (
            <div className="alert alert-danger" role="alert">
              <AlertTriangleIcon size={18} />
              <span>{erro}</span>
            </div>
          )}

          <p style={{ marginBottom: '1.25rem', fontSize: 'var(--font-size-md)', color: 'var(--color-text-main)' }}>
            Tem certeza de que deseja excluir permanentemente o anúncio de{' '}
            <strong>{hospedagem.titulo}</strong>?
          </p>

          <div className="alert alert-danger" style={{ fontSize: 'var(--font-size-xs)' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              <AlertTriangleIcon size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
              <div>
                <strong>Atenção:</strong> O anúncio será desativado e removido das buscas públicas. O histórico de reservas já concluídas permanecerá preservado no banco de dados.
              </div>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button type="button" className="btn btn-outline" onClick={onClose} disabled={loading}>
            Cancelar
          </button>
          <button type="button" className="btn btn-danger" onClick={handleConfirmar} disabled={loading}>
            {loading ? 'Excluindo...' : 'Sim, Excluir Acomodação'}
          </button>
        </div>
      </div>
    </div>
  )
}
