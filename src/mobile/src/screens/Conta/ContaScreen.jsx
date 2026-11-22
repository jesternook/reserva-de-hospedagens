import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, ActivityIndicator, StyleSheet } from 'react-native';
import { THEME } from '../../constants/theme';
import { useAuth } from '../../auth/useAuth';
import Alerta from '../../components/Alerta';
import Botao from '../../components/Botao';
import { extrairErro } from '../../services/api';
import { obterUsuario } from '../../services/usuarioService';
import { ROTULO_PERFIL } from '../../utils/perfil';
import AlterarSenhaForm from './AlterarSenhaForm';
import DadosPessoaisForm from './DadosPessoaisForm';
import ExcluirContaSecao from './ExcluirContaSecao';

export const ContaScreen = () => {
  const { usuario: resumo, sair } = useAuth();
  const usuarioId = resumo?.id;
  const [usuario, setUsuario] = useState(null);
  const [erroCarregamento, setErroCarregamento] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [tentativa, setTentativa] = useState(0);

  useEffect(() => {
    if (!usuarioId) return undefined;
    let ativo = true;
    obterUsuario(usuarioId)
      .then((dados) => {
        if (ativo) setUsuario(dados);
      })
      .catch((erro) => {
        if (ativo) setErroCarregamento(extrairErro(erro).mensagem);
      })
      .finally(() => {
        if (ativo) setCarregando(false);
      });
    return () => {
      ativo = false;
    };
  }, [usuarioId, tentativa]);

  const tentarNovamente = () => {
    setCarregando(true);
    setErroCarregamento(null);
    setTentativa((valor) => valor + 1);
  };

  if (!resumo) return null;

  if (carregando) {
    return (
      <View style={styles.estado} testID="conta-carregando">
        <ActivityIndicator color={THEME.colors.primary} />
        <Text style={styles.estadoTexto}>Carregando sua conta…</Text>
      </View>
    );
  }

  if (erroCarregamento || !usuario) {
    return (
      <View style={styles.estado} testID="conta-erro">
        <Alerta tipo="erro">{erroCarregamento ?? 'Não foi possível carregar sua conta.'}</Alerta>
        <Botao
          titulo="Tentar novamente"
          variante="secundario"
          onPress={tentarNovamente}
          testID="botao-tentar-novamente"
        />
      </View>
    );
  }

  return (
    <View style={styles.tela} testID="screen-conta">
      <View style={styles.header}>
        <Text style={styles.titulo}>Minha conta</Text>
        <View style={styles.perfilLinha}>
          <Text style={styles.perfilTexto}>Perfil: </Text>
          <View style={styles.etiqueta}>
            <Text style={styles.etiquetaTexto}>{ROTULO_PERFIL[usuario.perfil]}</Text>
          </View>
        </View>
      </View>

      <ScrollView
        style={styles.conteudo}
        contentContainerStyle={{ paddingBottom: 40 }}
        keyboardShouldPersistTaps="handled"
      >
        <DadosPessoaisForm usuario={usuario} onAtualizado={setUsuario} />
        <AlterarSenhaForm usuarioId={usuario.id} />
        <ExcluirContaSecao usuarioId={usuario.id} />

        <Botao titulo="Sair da conta" variante="secundario" onPress={sair} testID="botao-sair" />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: THEME.colors.background,
  },
  header: {
    backgroundColor: THEME.colors.surface,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.border,
  },
  titulo: {
    fontSize: 22,
    fontWeight: '700',
    color: THEME.colors.textMain,
  },
  perfilLinha: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  perfilTexto: {
    fontSize: 13,
    color: THEME.colors.textMuted,
  },
  etiqueta: {
    backgroundColor: THEME.colors.primaryLight,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: THEME.borderRadius.full,
  },
  etiquetaTexto: {
    fontSize: 12,
    fontWeight: '600',
    color: THEME.colors.primary,
  },
  conteudo: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  estado: {
    flex: 1,
    backgroundColor: THEME.colors.background,
    justifyContent: 'center',
    padding: 24,
    gap: 8,
  },
  estadoTexto: {
    textAlign: 'center',
    color: THEME.colors.textMuted,
    fontSize: 14,
  },
});

export default ContaScreen;
