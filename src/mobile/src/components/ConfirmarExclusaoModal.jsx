import React, { useState } from 'react';
import { THEME } from '../constants/theme';
import gestaoHospedagemService from '../services/gestaoHospedagemService';

export const ConfirmarExclusaoModal = ({ isOpen, onClose, hospedagem, onSucesso }) => {
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState(null);

  if (!isOpen || !hospedagem) return null;

  const handleExcluir = async () => {
    setCarregando(true);
    setErro(null);
    try {
      await gestaoHospedagemService.excluirHospedagem(hospedagem.id);
      setCarregando(false);
      onSucesso && onSucesso();
      onClose();
    } catch (err) {
      setCarregando(false);
      setErro(err.message || 'Falha ao desativar a acomodação.');
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.6)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: THEME.spacing.md,
        zIndex: 9999,
      }}
      data-testid="modal-confirmar-exclusao"
    >
      <div
        style={{
          width: '100%',
          maxWidth: 400,
          backgroundColor: THEME.colors.surface,
          borderRadius: THEME.borderRadius.xl,
          padding: THEME.spacing.lg,
          boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.2)',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: '50%',
            backgroundColor: THEME.colors.dangerBg,
            color: THEME.colors.danger,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 16px',
            fontSize: 22,
            fontWeight: 'bold',
          }}
        >
          ⚠️
        </div>

        <h2 style={{ margin: '0 0 8px', fontSize: 18, fontWeight: '700', color: THEME.colors.textMain }}>
          Desativar Acomodação?
        </h2>

        <p style={{ margin: '0 0 16px', fontSize: 14, color: THEME.colors.textMuted, lineHeight: 1.4 }}>
          Tem certeza de que deseja desativar <strong>{hospedagem.titulo}</strong>? O anúncio não será mais exibido nas buscas públicas, mantendo o histórico de reservas anteriores.
        </p>

        {erro && (
          <div
            style={{
              backgroundColor: THEME.colors.dangerBg,
              color: THEME.colors.danger,
              padding: 10,
              borderRadius: THEME.borderRadius.md,
              fontSize: 13,
              marginBottom: 16,
              textAlign: 'left',
            }}
          >
            {erro}
          </div>
        )}

        <div style={{ display: 'flex', gap: 10 }}>
          <button
            type="button"
            onClick={onClose}
            disabled={carregando}
            style={{
              flex: 1,
              padding: '12px',
              borderRadius: THEME.borderRadius.md,
              border: `1px solid ${THEME.colors.border}`,
              backgroundColor: THEME.colors.surface,
              color: THEME.colors.textMain,
              fontWeight: '600',
              cursor: 'pointer',
            }}
          >
            Cancelar
          </button>

          <button
            type="button"
            onClick={handleExcluir}
            disabled={carregando}
            style={{
              flex: 1,
              padding: '12px',
              borderRadius: THEME.borderRadius.md,
              border: 'none',
              backgroundColor: THEME.colors.danger,
              color: '#FFFFFF',
              fontWeight: '700',
              cursor: 'pointer',
            }}
          >
            {carregando ? 'Desativando...' : 'Sim, Desativar'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmarExclusaoModal;
