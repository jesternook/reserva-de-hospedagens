import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from 'react-native';
import { THEME } from '../constants/theme';
import { useAuth } from '../auth/useAuth';
import Alerta from '../components/Alerta';
import Botao from '../components/Botao';
import FormField from '../components/FormField';
import { extrairErro } from '../services/api';
import { login } from '../services/authService';
import {
  mapearDetalhesParaCampos,
  somenteErros,
  validarEmail,
  validarSenhaObrigatoria,
} from '../utils/validacao';

export const LoginScreen = ({ navigation, route }) => {
  const { entrar } = useAuth();
  const aviso = route?.params?.aviso ?? null;

  const [valores, setValores] = useState({ email: '', senha: '' });
  const [erros, setErros] = useState({});
  const [erroGeral, setErroGeral] = useState(null);
  const [enviando, setEnviando] = useState(false);

  const atualizar = (campo) => (texto) => {
    setValores((anterior) => ({ ...anterior, [campo]: texto }));
    setErros((anterior) => ({ ...anterior, [campo]: '' }));
  };

  const enviar = async () => {
    setErroGeral(null);

    const validacao = somenteErros({
      email: validarEmail(valores.email),
      senha: validarSenhaObrigatoria(valores.senha),
    });
    if (Object.keys(validacao).length > 0) {
      setErros(validacao);
      return;
    }

    setEnviando(true);
    try {
      const resposta = await login(valores.email.trim(), valores.senha);
      entrar(resposta);
    } catch (erro) {
      const { codigo, mensagem, detalhes } = extrairErro(erro);
      if (codigo === 'DADOS_INVALIDOS') setErros(mapearDetalhesParaCampos(detalhes));
      setErroGeral(mensagem);
      setEnviando(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.tela}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.conteudo}
        keyboardShouldPersistTaps="handled"
        testID="screen-login"
      >
        <View style={styles.cartao}>
          <Text style={styles.titulo}>Entrar</Text>
          <Text style={styles.subtitulo}>
            Acesse sua conta para reservar ou gerenciar hospedagens.
          </Text>

          {aviso && <Alerta tipo="info">{aviso}</Alerta>}
          {erroGeral && <Alerta tipo="erro">{erroGeral}</Alerta>}

          <FormField
            label="E-mail"
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            value={valores.email}
            onChangeText={atualizar('email')}
            erro={erros.email}
            testID="input-email"
          />
          <FormField
            label="Senha"
            secureTextEntry
            autoComplete="current-password"
            value={valores.senha}
            onChangeText={atualizar('senha')}
            erro={erros.senha}
            testID="input-senha"
          />

          <Botao titulo="Entrar" onPress={enviar} carregando={enviando} testID="botao-entrar" />

          <View style={styles.rodape}>
            <Text style={styles.rodapeTexto}>Ainda não tem conta? </Text>
            <TouchableOpacity
              onPress={() => navigation.navigate('Cadastro')}
              accessibilityRole="link"
            >
              <Text style={styles.rodapeLink}>Criar conta</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: THEME.colors.background,
  },
  conteudo: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  cartao: {
    backgroundColor: THEME.colors.surface,
    borderRadius: THEME.borderRadius.xl,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    padding: 24,
  },
  titulo: {
    fontSize: 22,
    fontWeight: '700',
    color: THEME.colors.textMain,
    marginBottom: 6,
  },
  subtitulo: {
    fontSize: 14,
    color: THEME.colors.textMuted,
    lineHeight: 20,
    marginBottom: 18,
  },
  rodape: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 18,
  },
  rodapeTexto: {
    fontSize: 13,
    color: THEME.colors.textMuted,
  },
  rodapeLink: {
    fontSize: 13,
    fontWeight: '600',
    color: THEME.colors.primary,
  },
});

export default LoginScreen;
