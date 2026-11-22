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
import { cadastrarUsuario } from '../services/usuarioService';
import { DESCRICAO_PERFIL, ROTULO_PERFIL } from '../utils/perfil';
import {
  mapearDetalhesParaCampos,
  somenteErros,
  validarConfirmacaoSenha,
  validarEmail,
  validarNome,
  validarSenha,
} from '../utils/validacao';

const PERFIS = ['HOSPEDE', 'PROPRIETARIO'];

export const CadastroScreen = ({ navigation }) => {
  const { entrar } = useAuth();

  const [etapa, setEtapa] = useState('perfil');
  const [perfil, setPerfil] = useState('');
  const [valores, setValores] = useState({ nome: '', email: '', senha: '', confirmacaoSenha: '' });
  const [erros, setErros] = useState({});
  const [erroGeral, setErroGeral] = useState(null);
  const [enviando, setEnviando] = useState(false);

  const atualizar = (campo) => (texto) => {
    setValores((anterior) => ({ ...anterior, [campo]: texto }));
    setErros((anterior) => ({ ...anterior, [campo]: '' }));
  };

  const continuar = () => {
    if (!perfil) {
      setErros({ perfil: 'Escolha como você quer usar a plataforma.' });
      return;
    }
    setErros({});
    setEtapa('dados');
  };

  const finalizar = async () => {
    setErroGeral(null);

    const validacao = somenteErros({
      nome: validarNome(valores.nome),
      email: validarEmail(valores.email),
      senha: validarSenha(valores.senha),
      confirmacaoSenha: validarConfirmacaoSenha(valores.senha, valores.confirmacaoSenha),
    });
    if (Object.keys(validacao).length > 0) {
      setErros(validacao);
      return;
    }

    const email = valores.email.trim();
    setEnviando(true);
    try {
      await cadastrarUsuario({ nome: valores.nome.trim(), email, senha: valores.senha, perfil });
    } catch (erro) {
      const { codigo, mensagem, detalhes } = extrairErro(erro);
      if (codigo === 'EMAIL_JA_CADASTRADO') {
        setErros({ email: mensagem });
      } else if (codigo === 'DADOS_INVALIDOS') {
        setErros(mapearDetalhesParaCampos(detalhes));
        setErroGeral(mensagem);
      } else {
        setErroGeral(mensagem);
      }
      setEnviando(false);
      return;
    }

    try {
      const resposta = await login(email, valores.senha);
      entrar(resposta);
    } catch {
      navigation.navigate('Login', {
        aviso: 'Conta criada com sucesso. Entre com seu e-mail e senha.',
      });
    }
  };

  if (etapa === 'perfil') {
    return (
      <ScrollView
        style={styles.tela}
        contentContainerStyle={styles.conteudo}
        keyboardShouldPersistTaps="handled"
        testID="screen-cadastro"
      >
        <View style={styles.cartao}>
          <Text style={styles.titulo}>Criar conta</Text>
          <Text style={styles.subtitulo}>Como você quer usar a plataforma?</Text>

          {PERFIS.map((opcao) => {
            const selecionada = perfil === opcao;
            return (
              <TouchableOpacity
                key={opcao}
                onPress={() => {
                  setPerfil(opcao);
                  setErros({});
                }}
                accessibilityRole="radio"
                accessibilityState={{ checked: selecionada }}
                testID={`opcao-${opcao}`}
                style={[
                  styles.opcao,
                  {
                    borderColor: selecionada ? THEME.colors.primary : THEME.colors.border,
                    backgroundColor: selecionada ? THEME.colors.primaryLight : THEME.colors.surface,
                  },
                ]}
              >
                <Text style={styles.opcaoTitulo}>{ROTULO_PERFIL[opcao]}</Text>
                <Text style={styles.opcaoDescricao}>{DESCRICAO_PERFIL[opcao]}</Text>
              </TouchableOpacity>
            );
          })}

          {erros.perfil ? (
            <Text style={styles.erroPerfil} accessibilityRole="alert">
              {erros.perfil}
            </Text>
          ) : null}

          <Botao titulo="Continuar" onPress={continuar} testID="botao-continuar" />

          <View style={styles.rodape}>
            <Text style={styles.rodapeTexto}>Já tem conta? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')} accessibilityRole="link">
              <Text style={styles.rodapeLink}>Entrar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.tela}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.conteudo}
        keyboardShouldPersistTaps="handled"
        testID="screen-cadastro-dados"
      >
        <View style={styles.cartao}>
          <Text style={styles.titulo}>{`Cadastro de ${ROTULO_PERFIL[perfil]}`}</Text>
          <Text style={styles.subtitulo}>Preencha seus dados para concluir.</Text>

          {erroGeral && <Alerta tipo="erro">{erroGeral}</Alerta>}

          <FormField
            label="Nome completo"
            autoComplete="name"
            value={valores.nome}
            onChangeText={atualizar('nome')}
            erro={erros.nome}
            testID="input-nome"
          />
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
            autoComplete="new-password"
            dica="Mínimo de 8 caracteres."
            value={valores.senha}
            onChangeText={atualizar('senha')}
            erro={erros.senha}
            testID="input-senha"
          />
          <FormField
            label="Confirmar senha"
            secureTextEntry
            autoComplete="new-password"
            value={valores.confirmacaoSenha}
            onChangeText={atualizar('confirmacaoSenha')}
            erro={erros.confirmacaoSenha}
            testID="input-confirmacao-senha"
          />

          <View style={styles.acoes}>
            <View style={styles.acaoItem}>
              <Botao
                titulo="Voltar"
                variante="secundario"
                onPress={() => setEtapa('perfil')}
                disabled={enviando}
                testID="botao-voltar"
              />
            </View>
            <View style={styles.acaoItem}>
              <Botao
                titulo="Finalizar"
                onPress={finalizar}
                carregando={enviando}
                testID="botao-finalizar"
              />
            </View>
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
  opcao: {
    borderWidth: 1,
    borderRadius: THEME.borderRadius.lg,
    padding: 16,
    marginBottom: 10,
  },
  opcaoTitulo: {
    fontSize: 15,
    fontWeight: '700',
    color: THEME.colors.textMain,
    marginBottom: 4,
  },
  opcaoDescricao: {
    fontSize: 13,
    color: THEME.colors.textMuted,
    lineHeight: 18,
  },
  erroPerfil: {
    fontSize: 12,
    color: THEME.colors.danger,
    fontWeight: '600',
    marginBottom: 10,
  },
  acoes: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4,
  },
  acaoItem: {
    flex: 1,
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

export default CadastroScreen;
