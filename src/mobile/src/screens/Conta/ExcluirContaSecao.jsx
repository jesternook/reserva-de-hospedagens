import React, { useState } from 'react';
import { View, Text, Alert, StyleSheet } from 'react-native';
import { THEME } from '../../constants/theme';
import { useAuth } from '../../auth/useAuth';
import Alerta from '../../components/Alerta';
import Botao from '../../components/Botao';
import { extrairErro } from '../../services/api';
import { excluirUsuario } from '../../services/usuarioService';

export default function ExcluirContaSecao({ usuarioId }) {
  const { sair } = useAuth();
  const [erro, setErro] = useState(null);
  const [excluindo, setExcluindo] = useState(false);

  const excluir = async () => {
    setExcluindo(true);
    setErro(null);
    try {
      await excluirUsuario(usuarioId);
      sair();
    } catch (e) {
      setErro(extrairErro(e).mensagem);
      setExcluindo(false);
    }
  };

  const confirmarExclusao = () => {
    Alert.alert(
      'Excluir conta?',
      'Esta ação não pode ser desfeita. Deseja realmente excluir sua conta?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Sim, excluir', style: 'destructive', onPress: excluir },
      ]
    );
  };

  return (
    <View style={[styles.secao, styles.secaoPerigo]} testID="secao-excluir-conta">
      <Text style={styles.tituloSecao}>Excluir conta</Text>
      <Text style={styles.descricao}>
        A exclusão é definitiva: seus dados pessoais são removidos e você deixa de acessar a
        plataforma. Reservas confirmadas e hospedagens cadastradas precisam ser encerradas antes.
      </Text>
      {erro && <Alerta tipo="erro">{erro}</Alerta>}
      <Botao
        titulo="Excluir minha conta"
        variante="perigo"
        onPress={confirmarExclusao}
        carregando={excluindo}
        testID="botao-excluir-conta"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  secao: {
    backgroundColor: THEME.colors.surface,
    borderRadius: THEME.borderRadius.xl,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    padding: 20,
    marginBottom: 16,
  },
  secaoPerigo: {
    borderColor: THEME.colors.danger,
  },
  tituloSecao: {
    fontSize: 16,
    fontWeight: '700',
    color: THEME.colors.textMain,
    marginBottom: 14,
  },
  descricao: {
    fontSize: 13,
    color: THEME.colors.textMuted,
    lineHeight: 19,
    marginBottom: 14,
  },
});
