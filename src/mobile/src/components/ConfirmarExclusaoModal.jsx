import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, StyleSheet } from 'react-native';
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
    <Modal visible transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.overlay} testID="modal-confirmar-exclusao">
        <View style={styles.caixa}>
          <View style={styles.iconeAlerta}>
            <Text style={styles.iconeAlertaTexto}>⚠️</Text>
          </View>

          <Text style={styles.tituloModal}>Desativar Acomodação?</Text>

          <Text style={styles.descricao}>
            Tem certeza de que deseja desativar{' '}
            <Text style={styles.destaque}>{hospedagem.titulo}</Text>? O anúncio não será mais
            exibido nas buscas públicas, mantendo o histórico de reservas anteriores.
          </Text>

          {erro && (
            <View style={styles.erroBox}>
              <Text style={styles.erroTexto}>{erro}</Text>
            </View>
          )}

          <View style={styles.linhaBotoes}>
            <TouchableOpacity
              onPress={onClose}
              disabled={carregando}
              style={styles.botaoCancelar}
            >
              <Text style={styles.botaoCancelarTexto}>Cancelar</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleExcluir}
              disabled={carregando}
              style={[styles.botaoConfirmar, carregando && { opacity: 0.7 }]}
            >
              <Text style={styles.botaoConfirmarTexto}>
                {carregando ? 'Desativando...' : 'Sim, Desativar'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.6)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: THEME.spacing.md,
  },
  caixa: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: THEME.colors.surface,
    borderRadius: THEME.borderRadius.xl,
    padding: THEME.spacing.lg,
    alignItems: 'center',
  },
  iconeAlerta: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: THEME.colors.dangerBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  iconeAlertaTexto: {
    fontSize: 22,
  },
  tituloModal: {
    fontSize: 18,
    fontWeight: '700',
    color: THEME.colors.textMain,
    marginBottom: 8,
    textAlign: 'center',
  },
  descricao: {
    fontSize: 14,
    color: THEME.colors.textMuted,
    lineHeight: 20,
    textAlign: 'center',
    marginBottom: 16,
  },
  destaque: {
    fontWeight: '700',
    color: THEME.colors.textMain,
  },
  erroBox: {
    alignSelf: 'stretch',
    backgroundColor: THEME.colors.dangerBg,
    padding: 10,
    borderRadius: THEME.borderRadius.md,
    marginBottom: 16,
  },
  erroTexto: {
    color: THEME.colors.danger,
    fontSize: 13,
  },
  linhaBotoes: {
    flexDirection: 'row',
    gap: 10,
    alignSelf: 'stretch',
  },
  botaoCancelar: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: THEME.borderRadius.md,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    backgroundColor: THEME.colors.surface,
    alignItems: 'center',
  },
  botaoCancelarTexto: {
    color: THEME.colors.textMain,
    fontWeight: '600',
    fontSize: 14,
  },
  botaoConfirmar: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: THEME.borderRadius.md,
    backgroundColor: THEME.colors.danger,
    alignItems: 'center',
  },
  botaoConfirmarTexto: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
});

export default ConfirmarExclusaoModal;
