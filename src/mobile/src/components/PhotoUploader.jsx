import React, { useState } from 'react';
import cameraService from '../services/cameraService';
import { THEME } from '../constants/theme';

export const PhotoUploader = ({ fotos = [], onFotosChange }) => {
  const [carregando, setCarregando] = useState(false);

  const handleTirarFoto = async () => {
    setCarregando(true);
    const resultado = await cameraService.tirarFoto();
    setCarregando(false);
    if (resultado.sucesso && resultado.uri) {
      onFotosChange([...fotos, resultado.uri]);
    }
  };

  const handleGaleria = async () => {
    setCarregando(true);
    const resultado = await cameraService.selecionarDaGaleria();
    setCarregando(false);
    if (resultado.sucesso && resultado.fotos) {
      onFotosChange([...fotos, ...resultado.fotos]);
    }
  };

  const handleRemoverFoto = (index) => {
    const novasFotos = fotos.filter((_, i) => i !== index);
    onFotosChange(novasFotos);
  };

  return (
    <div style={{ marginBottom: THEME.spacing.md }}>
      <label
        style={{
          display: 'block',
          fontSize: 13,
          fontWeight: '600',
          color: THEME.colors.textMain,
          marginBottom: 6,
        }}
      >
        Fotos da Hospedagem (Câmera / Galeria)
      </label>

      {/* Botões de Ação com Hardware do Smartphone */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
        <button
          type="button"
          onClick={handleTirarFoto}
          disabled={carregando}
          style={{
            flex: 1,
            padding: '10px 12px',
            backgroundColor: THEME.colors.primaryLight,
            border: `1px solid ${THEME.colors.borderFocus}`,
            borderRadius: THEME.borderRadius.md,
            color: THEME.colors.primary,
            fontSize: 13,
            fontWeight: '600',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
          }}
        >
          📷 Tirar Foto (Câmera)
        </button>

        <button
          type="button"
          onClick={handleGaleria}
          disabled={carregando}
          style={{
            flex: 1,
            padding: '10px 12px',
            backgroundColor: THEME.colors.surfaceHover,
            border: `1px solid ${THEME.colors.border}`,
            borderRadius: THEME.borderRadius.md,
            color: THEME.colors.textMain,
            fontSize: 13,
            fontWeight: '600',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
          }}
        >
          🖼️ Abrir Galeria
        </button>
      </div>

      {/* Grade de Miniaturas das Fotos */}
      {fotos.length > 0 && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 8,
            marginTop: 8,
          }}
        >
          {fotos.map((uri, index) => (
            <div
              key={index}
              style={{
                position: 'relative',
                borderRadius: THEME.borderRadius.md,
                overflow: 'hidden',
                aspectRatio: '1',
                backgroundColor: THEME.colors.surfaceHover,
                border: index === 0 ? `2px solid ${THEME.colors.secondary}` : `1px solid ${THEME.colors.border}`,
              }}
            >
              <img
                src={uri}
                alt={`Foto ${index + 1}`}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              {index === 0 && (
                <span
                  style={{
                    position: 'absolute',
                    bottom: 2,
                    left: 2,
                    backgroundColor: 'rgba(0,0,0,0.6)',
                    color: '#FFF',
                    fontSize: 9,
                    fontWeight: '700',
                    padding: '2px 4px',
                    borderRadius: 4,
                  }}
                >
                  CAPA
                </span>
              )}
              <button
                type="button"
                onClick={() => handleRemoverFoto(index)}
                aria-label={`Remover foto ${index + 1}`}
                style={{
                  position: 'absolute',
                  top: 2,
                  right: 2,
                  width: 20,
                  height: 20,
                  borderRadius: '50%',
                  backgroundColor: 'rgba(220, 38, 38, 0.85)',
                  color: '#FFF',
                  border: 'none',
                  fontSize: 11,
                  fontWeight: 'bold',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PhotoUploader;
