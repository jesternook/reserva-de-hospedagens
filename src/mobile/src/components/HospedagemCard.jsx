import React from 'react';
import { THEME } from '../constants/theme';

export const HospedagemCard = ({
  hospedagem,
  onEditar,
  onGerenciarDatas,
  onAlternarStatus,
  onExcluir,
}) => {
  const isPublicado = hospedagem.status === 'PUBLICADO';

  return (
    <div
      style={{
        backgroundColor: THEME.colors.surface,
        borderRadius: THEME.borderRadius.xl,
        border: `1px solid ${THEME.colors.border}`,
        padding: THEME.spacing.md,
        marginBottom: THEME.spacing.md,
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)',
      }}
      data-testid={`card-hospedagem-${hospedagem.id}`}
    >
      <div style={{ display: 'flex', gap: THEME.spacing.md, alignItems: 'flex-start' }}>
        {/* Thumbnail da Hospedagem */}
        <img
          src={hospedagem.fotoCapa || (hospedagem.fotos && hospedagem.fotos[0]?.url) || 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=400&q=80'}
          alt={hospedagem.titulo}
          style={{
            width: 88,
            height: 88,
            borderRadius: THEME.borderRadius.lg,
            objectFit: 'cover',
            backgroundColor: THEME.colors.surfaceHover,
            flexShrink: 0,
          }}
        />

        {/* Informações Principais */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <h3
              style={{
                margin: 0,
                fontSize: 16,
                fontWeight: '700',
                color: THEME.colors.textMain,
                lineHeight: 1.3,
                wordBreak: 'break-word',
              }}
            >
              {hospedagem.titulo}
            </h3>

            {/* Menu Opções / Excluir */}
            <button
              onClick={() => onExcluir(hospedagem)}
              title="Excluir acomodação"
              aria-label="Excluir acomodação"
              style={{
                background: 'none',
                border: 'none',
                color: THEME.colors.textMuted,
                cursor: 'pointer',
                padding: '4px 8px',
                fontSize: 16,
                lineHeight: 1,
              }}
            >
              ⋮
            </button>
          </div>

          {/* Localização e Capacidade */}
          <p
            style={{
              margin: '4px 0',
              fontSize: 13,
              color: THEME.colors.textMuted,
            }}
          >
            {hospedagem.cidade && hospedagem.estado ? `${hospedagem.cidade}, ${hospedagem.estado}` : 'Localização'} • {hospedagem.capacidadeHospedes || 2} hóspedes
          </p>

          {/* Preço e Badge de Status */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: THEME.spacing.sm,
              marginTop: 6,
            }}
          >
            <span
              style={{
                display: 'inline-block',
                padding: '3px 10px',
                borderRadius: THEME.borderRadius.full,
                fontSize: 11,
                fontWeight: '700',
                letterSpacing: '0.04em',
                backgroundColor: isPublicado ? THEME.colors.successBg : THEME.colors.warningBg,
                color: isPublicado ? THEME.colors.success : THEME.colors.warning,
              }}
              data-testid={`badge-status-${hospedagem.id}`}
            >
              {hospedagem.status}
            </span>

            <span
              style={{
                fontSize: 14,
                fontWeight: '700',
                color: THEME.colors.textMain,
              }}
            >
              R$ {Number(hospedagem.precoPorNoite || 0).toFixed(2)}
              <span style={{ fontSize: 12, fontWeight: '400', color: THEME.colors.textMuted }}> / noite</span>
            </span>
          </div>
        </div>
      </div>

      {/* Linha de Botões de Ação Touch (Wireframe: Editar | Gerenciar datas | Pausar/Publicar) */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1.3fr 1fr',
          gap: 8,
          marginTop: THEME.spacing.md,
          paddingTop: 10,
          borderTop: `1px solid ${THEME.colors.border}`,
        }}
      >
        <button
          onClick={() => onEditar(hospedagem)}
          style={{
            padding: '8px 10px',
            backgroundColor: THEME.colors.surface,
            border: `1px solid ${THEME.colors.border}`,
            borderRadius: THEME.borderRadius.full,
            color: THEME.colors.textMain,
            fontSize: 12,
            fontWeight: '600',
            cursor: 'pointer',
            textAlign: 'center',
          }}
        >
          Editar
        </button>

        <button
          onClick={() => onGerenciarDatas(hospedagem)}
          style={{
            padding: '8px 10px',
            backgroundColor: THEME.colors.surface,
            border: `1px solid ${THEME.colors.border}`,
            borderRadius: THEME.borderRadius.full,
            color: THEME.colors.textMain,
            fontSize: 12,
            fontWeight: '600',
            cursor: 'pointer',
            textAlign: 'center',
          }}
        >
          Gerenciar datas
        </button>

        <button
          onClick={() => onAlternarStatus(hospedagem)}
          style={{
            padding: '8px 10px',
            backgroundColor: isPublicado ? THEME.colors.surface : THEME.colors.primaryLight,
            border: `1px solid ${isPublicado ? THEME.colors.border : THEME.colors.primary}`,
            borderRadius: THEME.borderRadius.full,
            color: isPublicado ? THEME.colors.textMain : THEME.colors.primary,
            fontSize: 12,
            fontWeight: '700',
            cursor: 'pointer',
            textAlign: 'center',
          }}
        >
          {isPublicado ? 'Pausar' : 'Publicar'}
        </button>
      </div>
    </div>
  );
};

export default HospedagemCard;
