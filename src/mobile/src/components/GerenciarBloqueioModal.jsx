import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { THEME } from '../constants/theme';
import gestaoHospedagemService from '../services/gestaoHospedagemService';

const parseData = (texto) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(texto)) return null;
  const data = new Date(`${texto}T00:00:00`);
  return isNaN(data.getTime()) ? null : data;
};

export const GerenciarBloqueioModal = ({ isOpen, onClose, hospedagem, onSucesso }) => {
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [motivo, setMotivo] = useState('');
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState(null);

  if (!isOpen || !hospedagem) return null;

  const handleSubmit = async () => {
    setErro(null);

    const dataInicio = parseData(checkIn);
    const dataFim = parseData(checkOut);

    if (!dataInicio || !dataFim) {
      setErro('Informe as datas de início e término no formato AAAA-MM-DD.');
      return;
    }

    if (dataFim <= dataInicio) {
      setErro('A data de término deve ser posterior à data de início.');
      return;
    }

    setCarregando(true);
    try {
      await gestaoHospedagemService.criarBloqueio(hospedagem.id, {
        checkIn: dataInicio.toISOString(),
        checkOut: dataFim.toISOString(),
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
    <Modal visible transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.overlay} testID="modal-bloqueio">
        <View style={styles.folha}>
          <ScrollView keyboardShouldPersistTaps="handled">
            <View style={styles.linhaTitulo}>
              <Text style={styles.tituloModal}>Bloquear Datas na Agenda</Text>
              <TouchableOpacity onPress={onClose} accessibilityLabel="Fechar">
                <Text style={styles.botaoFecharTexto}>✕</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.subtitulo}>
              Acomodação: <Text style={styles.destaque}>{hospedagem.titulo}</Text>
            </Text>

            {erro && (
              <View style={styles.erroBox}>
                <Text style={styles.erroTexto}>{erro}</Text>
              </View>
            )}

            <View style={styles.campo}>
              <Text style={styles.rotulo}>Data Início (Check-in)</Text>
              <TextInput
                placeholder="AAAA-MM-DD"
                placeholderTextColor={THEME.colors.textSubtle}
                value={checkIn}
                onChangeText={setCheckIn}
                keyboardType="numbers-and-punctuation"
                maxLength={10}
                style={styles.input}
              />
            </View>

            <View style={styles.campo}>
              <Text style={styles.rotulo}>Data Fim (Check-out)</Text>
              <TextInput
                placeholder="AAAA-MM-DD"
                placeholderTextColor={THEME.colors.textSubtle}
                value={checkOut}
                onChangeText={setCheckOut}
                keyboardType="numbers-and-punctuation"
                maxLength={10}
                style={styles.input}
              />
            </View>

            <View style={styles.campo}>
              <Text style={styles.rotulo}>Motivo do Bloqueio</Text>
              <TextInput
                placeholder="Ex: Reforma dos banheiros, manutenção, uso próprio"
                placeholderTextColor={THEME.colors.textSubtle}
                value={motivo}
                onChangeText={setMotivo}
                style={styles.input}
              />
            </View>

            <View style={styles.linhaBotoes}>
              <TouchableOpacity
                onPress={onClose}
                disabled={carregando}
                style={styles.botaoCancelar}
              >
                <Text style={styles.botaoCancelarTexto}>Cancelar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={handleSubmit}
                disabled={carregando}
                style={[styles.botaoConfirmar, carregando && { opacity: 0.7 }]}
              >
                <Text style={styles.botaoConfirmarTexto}>
                  {carregando ? 'Salvando...' : 'Confirmar Bloqueio'}
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.6)',
    justifyContent: 'flex-end',
  },
  folha: {
    backgroundColor: THEME.colors.surface,
    borderTopLeftRadius: THEME.borderRadius.xl,
    borderTopRightRadius: THEME.borderRadius.xl,
    padding: THEME.spacing.lg,
    maxHeight: '90%',
  },
  linhaTitulo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  tituloModal: {
    fontSize: 18,
    fontWeight: '700',
    color: THEME.colors.textMain,
  },
  botaoFecharTexto: {
    fontSize: 20,
    color: THEME.colors.textMuted,
    padding: 4,
  },
  subtitulo: {
    fontSize: 13,
    color: THEME.colors.textMuted,
    marginBottom: 16,
  },
  destaque: {
    fontWeight: '700',
    color: THEME.colors.textMain,
  },
  erroBox: {
    backgroundColor: THEME.colors.dangerBg,
    padding: 10,
    borderRadius: THEME.borderRadius.md,
    marginBottom: 12,
  },
  erroTexto: {
    color: THEME.colors.danger,
    fontSize: 13,
  },
  campo: {
    marginBottom: 12,
  },
  rotulo: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 4,
    color: THEME.colors.textMain,
  },
  input: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: THEME.borderRadius.md,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    backgroundColor: THEME.colors.surface,
    fontSize: 14,
    color: THEME.colors.textMain,
  },
  linhaBotoes: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 16,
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
    backgroundColor: THEME.colors.primary,
    alignItems: 'center',
  },
  botaoConfirmarTexto: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
});

export default GerenciarBloqueioModal;
