import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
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
    <View style={styles.container}>
      <Text style={styles.rotulo}>Fotos da Hospedagem (Câmera / Galeria)</Text>

      <View style={styles.linhaBotoes}>
        <TouchableOpacity
          onPress={handleTirarFoto}
          disabled={carregando}
          style={[styles.botaoCamera, carregando && { opacity: 0.6 }]}
          testID="botao-tirar-foto"
        >
          <Text style={styles.botaoCameraTexto}>📷 Tirar Foto (Câmera)</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleGaleria}
          disabled={carregando}
          style={[styles.botaoGaleria, carregando && { opacity: 0.6 }]}
          testID="botao-abrir-galeria"
        >
          <Text style={styles.botaoGaleriaTexto}>🖼️ Abrir Galeria</Text>
        </TouchableOpacity>
      </View>

      {fotos.length > 0 && (
        <View style={styles.grade}>
          {fotos.map((uri, index) => (
            <View
              key={`${uri}-${index}`}
              style={[
                styles.miniatura,
                index === 0
                  ? { borderWidth: 2, borderColor: THEME.colors.secondary }
                  : { borderWidth: 1, borderColor: THEME.colors.border },
              ]}
            >
              <Image
                source={{ uri }}
                accessibilityLabel={`Foto ${index + 1}`}
                style={styles.miniaturaImagem}
              />
              {index === 0 && (
                <View style={styles.badgeCapa}>
                  <Text style={styles.badgeCapaTexto}>CAPA</Text>
                </View>
              )}
              <TouchableOpacity
                onPress={() => handleRemoverFoto(index)}
                accessibilityLabel={`Remover foto ${index + 1}`}
                style={styles.botaoRemover}
              >
                <Text style={styles.botaoRemoverTexto}>✕</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: THEME.spacing.md,
  },
  rotulo: {
    fontSize: 13,
    fontWeight: '600',
    color: THEME.colors.textMain,
    marginBottom: 6,
  },
  linhaBotoes: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 10,
  },
  botaoCamera: {
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: THEME.colors.primaryLight,
    borderWidth: 1,
    borderColor: THEME.colors.borderFocus,
    borderRadius: THEME.borderRadius.md,
    alignItems: 'center',
  },
  botaoCameraTexto: {
    color: THEME.colors.primary,
    fontSize: 13,
    fontWeight: '600',
  },
  botaoGaleria: {
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: THEME.colors.surfaceHover,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    borderRadius: THEME.borderRadius.md,
    alignItems: 'center',
  },
  botaoGaleriaTexto: {
    color: THEME.colors.textMain,
    fontSize: 13,
    fontWeight: '600',
  },
  grade: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 8,
  },
  miniatura: {
    width: '31%',
    aspectRatio: 1,
    borderRadius: THEME.borderRadius.md,
    overflow: 'hidden',
    backgroundColor: THEME.colors.surfaceHover,
  },
  miniaturaImagem: {
    width: '100%',
    height: '100%',
  },
  badgeCapa: {
    position: 'absolute',
    bottom: 2,
    left: 2,
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 4,
  },
  badgeCapaTexto: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '700',
  },
  botaoRemover: {
    position: 'absolute',
    top: 2,
    right: 2,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: 'rgba(220, 38, 38, 0.85)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  botaoRemoverTexto: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: 'bold',
    lineHeight: 13,
  },
});

export default PhotoUploader;
