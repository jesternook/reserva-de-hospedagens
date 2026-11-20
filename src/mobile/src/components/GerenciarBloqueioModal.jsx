import React, { useState } from 'react';
import { THEME } from '../constants/theme';
import gestaoHospedagemService from '../services/gestaoHospedagemService';

export const GerenciarBloqueioModal = ({ isOpen, onClose, hospedagem, onSucesso }) => {
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [motivo, setMotivo] = useState('');
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState(null);

  if (!isOpen || !hospedagem) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErro(null);

    if (!checkIn || !checkOut) {
      setErro('Informe as datas de início e término do bloqueio.');
      return;
    }

    if (new Date(checkOut) <= new Date(checkIn)) {
      setErro('A data de término deve ser posterior à data de início.');
      return;
    }

    setCarregando(true);
    try {
      await gestaoHospedagemService.criarBloqueio(hospedagem.id, {
        checkIn: new Date(checkIn).toISOString(),
        checkOut: new Date(checkOut).toISOString(),
        motivo: motivo || 'Bloqueio administrativo',
      });
      setCarregando(false);
      onSucesso && onSucesso();
      onClose();
    } catch (err) {
      setCarregando(false);
      setErro(err.message || 'Falha ao registrar bloqueio de datas.');
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.6)',
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
        zIndex: 9999,
      }}
      data-testid="modal-bloqueio"
    >
      <div
        style={{
          width: '100%',
          maxWidth: 480,
          backgroundColor: THEME.colors.surface,
          borderTopLeftRadius: THEME.borderRadius.xl,
          borderTopRightRadius: THEME.borderRadius.xl,
          padding: THEME.spacing.lg,
          boxShadow: '0 -4px 20px rgba(0, 0, 0, 0.15)',
          maxHeight: '90vh',
          overflowY: 'auto',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <h2 style={{ margin: 0, fontSize: 18, fontWeight: '700', color: THEME.colors.textMain }}>
            Bloquear Datas na Agenda
          </h2>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              fontSize: 20,
              color: THEME.colors.textMuted,
              cursor: 'pointer',
            }}
          >
            ✕
          </button>
        </div>

        <p style={{ margin: '0 0 16px', fontSize: 13, color: THEME.colors.textMuted }}>
          Acomodação: <strong>{hospedagem.titulo}</strong>
        </p>

        {erro && (
          <div
            style={{
              backgroundColor: THEME.colors.dangerBg,
              color: THEME.colors.danger,
              padding: 10,
              borderRadius: THEME.borderRadius.md,
              fontSize: 13,
              marginBottom: 12,
            }}
          >
            {erro}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 12 }}>
            <label style={{ display: 'block', fontSize: 13, fontWeight: '600', marginBottom: 4, color: THEME.colors.textMain }}>
              Data Início (Check-in)
            </label>
            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              required
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: THEME.borderRadius.md,
                border: `1px solid ${THEME.colors.border}`,
                fontSize: 14,
                boxSizing: 'border-box',
              }}
            />
          </div>

          <div style={{ marginBottom: 12 }}>
            <label style={{ display: 'block', fontSize: 13, fontWeight: '600', marginBottom: 4, color: THEME.colors.textMain }}>
              Data Fim (Check-out)
            </label>
            <input
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              required
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: THEME.borderRadius.md,
                border: `1px solid ${THEME.colors.border}`,
                fontSize: 14,
                boxSizing: 'border-box',
              }}
            />
          </div>

          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', fontSize: 13, fontWeight: '600', marginBottom: 4, color: THEME.colors.textMain }}>
              Motivo do Bloqueio
            </label>
            <input
              type="text"
              placeholder="Ex: Reforma dos banheiros, manutenção, uso próprio"
              value={motivo}
              onChange={(e) => setMotivo(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: THEME.borderRadius.md,
                border: `1px solid ${THEME.colors.border}`,
                fontSize: 14,
                boxSizing: 'border-box',
              }}
            />
          </div>

          <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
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
              type="submit"
              disabled={carregando}
              style={{
                flex: 1,
                padding: '12px',
                borderRadius: THEME.borderRadius.md,
                border: 'none',
                backgroundColor: THEME.colors.primary,
                color: '#FFFFFF',
                fontWeight: '700',
                cursor: 'pointer',
              }}
            >
              {carregando ? 'Salvando...' : 'Confirmar Bloqueio'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default GerenciarBloqueioModal;
