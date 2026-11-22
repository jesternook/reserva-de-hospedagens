import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { THEME } from '../constants/theme';

export const FormField = ({ label, erro, dica, testID, ...inputProps }) => (
  <View style={styles.campo}>
    <Text style={styles.rotulo}>{label}</Text>
    <TextInput
      placeholderTextColor={THEME.colors.textSubtle}
      style={[styles.input, erro ? styles.inputErro : null]}
      accessibilityLabel={label}
      testID={testID}
      {...inputProps}
    />
    {dica && !erro ? <Text style={styles.dica}>{dica}</Text> : null}
    {erro ? (
      <Text style={styles.erro} accessibilityRole="alert">
        {erro}
      </Text>
    ) : null}
  </View>
);

const styles = StyleSheet.create({
  campo: {
    marginBottom: 14,
  },
  rotulo: {
    fontSize: 13,
    fontWeight: '600',
    color: THEME.colors.textMain,
    marginBottom: 6,
  },
  input: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: THEME.borderRadius.lg,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    backgroundColor: THEME.colors.surface,
    fontSize: 14,
    color: THEME.colors.textMain,
  },
  inputErro: {
    borderColor: THEME.colors.danger,
  },
  dica: {
    fontSize: 12,
    color: THEME.colors.textMuted,
    marginTop: 4,
  },
  erro: {
    fontSize: 12,
    color: THEME.colors.danger,
    fontWeight: '600',
    marginTop: 4,
  },
});

export default FormField;
