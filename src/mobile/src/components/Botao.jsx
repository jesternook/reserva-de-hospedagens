import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { THEME } from '../constants/theme';

const VARIANTES = {
  primario: {
    fundo: THEME.colors.primary,
    texto: '#FFFFFF',
    borda: THEME.colors.primary,
  },
  secundario: {
    fundo: THEME.colors.surface,
    texto: THEME.colors.textMain,
    borda: THEME.colors.border,
  },
  perigo: {
    fundo: THEME.colors.danger,
    texto: '#FFFFFF',
    borda: THEME.colors.danger,
  },
};

export const Botao = ({
  titulo,
  onPress,
  variante = 'primario',
  carregando = false,
  disabled = false,
  testID,
}) => {
  const cores = VARIANTES[variante] ?? VARIANTES.primario;
  const inativo = disabled || carregando;

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={inativo}
      accessibilityRole="button"
      accessibilityLabel={titulo}
      testID={testID}
      style={[
        styles.botao,
        { backgroundColor: cores.fundo, borderColor: cores.borda },
        inativo ? styles.inativo : null,
      ]}
    >
      {carregando ? (
        <ActivityIndicator color={cores.texto} size="small" />
      ) : (
        <Text style={[styles.texto, { color: cores.texto }]}>{titulo}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  botao: {
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: THEME.borderRadius.lg,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 46,
  },
  inativo: {
    opacity: 0.6,
  },
  texto: {
    fontSize: 14,
    fontWeight: '600',
  },
});

export default Botao;
