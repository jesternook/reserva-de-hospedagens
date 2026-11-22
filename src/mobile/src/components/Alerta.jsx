import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { THEME } from '../constants/theme';

const ESTILOS_TIPO = {
  info: { fundo: THEME.colors.primaryLight, texto: THEME.colors.primary },
  sucesso: { fundo: THEME.colors.successBg, texto: THEME.colors.success },
  erro: { fundo: THEME.colors.dangerBg, texto: THEME.colors.danger },
};

export const Alerta = ({ tipo = 'info', children }) => {
  const cores = ESTILOS_TIPO[tipo] ?? ESTILOS_TIPO.info;
  return (
    <View
      style={[styles.caixa, { backgroundColor: cores.fundo }]}
      accessibilityRole="alert"
      testID={`alerta-${tipo}`}
    >
      <Text style={[styles.texto, { color: cores.texto }]}>{children}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  caixa: {
    padding: 12,
    borderRadius: THEME.borderRadius.md,
    marginBottom: 12,
  },
  texto: {
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 18,
  },
});

export default Alerta;
