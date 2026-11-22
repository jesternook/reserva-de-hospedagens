import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { THEME } from '../../constants/theme';
import Alerta from '../../components/Alerta';
import Botao from '../../components/Botao';
import FormField from '../../components/FormField';
import { extrairErro } from '../../services/api';
import { alterarSenha } from '../../services/usuarioService';
import {
  mapearDetalhesParaCampos,
  somenteErros,
  validarConfirmacaoSenha,
  validarSenha,
  validarSenhaObrigatoria,
} from '../../utils/validacao';

const VALORES_INICIAIS = { senhaAtual: '', novaSenha: '', confirmacaoSenha: '' };

export default function AlterarSenhaForm({ usuarioId }) {
  const [valores, setValores] = useState(VALORES_INICIAIS);
  const [erros, setErros] = useState({});
  const [mensagem, setMensagem] = useState(null);
  const [enviando, setEnviando] = useState(false);

  const atualizar = (campo) => (texto) => {
    setValores((anterior) => ({ ...anterior, [campo]: texto }));
    setErros((anterior) => ({ ...anterior, [campo]: '' }));
    setMensagem(null);
  };

  const salvar = async () => {
    setMensagem(null);

    const validacao = somenteErros({
      senhaAtual: validarSenhaObrigatoria(valores.senhaAtual, 'senha atual'),
      novaSenha: validarSenha(valores.novaSenha, 'nova senha'),
      confirmacaoSenha: validarConfirmacaoSenha(valores.novaSenha, valores.confirmacaoSenha),
    });
    if (Object.keys(validacao).length > 0) {
      setErros(validacao);
      return;
    }

    setEnviando(true);
    try {
      await alterarSenha(usuarioId, { senhaAtual: valores.senhaAtual, novaSenha: valores.novaSenha });
      setValores(VALORES_INICIAIS);
      setMensagem({ tipo: 'sucesso', texto: 'Senha alterada com sucesso.' });
    } catch (erro) {
      const { codigo, mensagem: texto, detalhes } = extrairErro(erro);
      if (codigo === 'SENHA_ATUAL_INCORRETA') {
        setErros({ senhaAtual: texto });
      } else if (codigo === 'DADOS_INVALIDOS') {
        setErros(mapearDetalhesParaCampos(detalhes));
      } else {
        setMensagem({ tipo: 'erro', texto });
      }
    } finally {
      setEnviando(false);
    }
  };

  return (
    <View style={styles.secao} testID="secao-alterar-senha">
      <Text style={styles.tituloSecao}>Alterar senha</Text>
      {mensagem && <Alerta tipo={mensagem.tipo}>{mensagem.texto}</Alerta>}
      <FormField
        label="Senha atual"
        secureTextEntry
        autoComplete="current-password"
        value={valores.senhaAtual}
        onChangeText={atualizar('senhaAtual')}
        erro={erros.senhaAtual}
        testID="input-senha-atual"
      />
      <FormField
        label="Nova senha"
        secureTextEntry
        autoComplete="new-password"
        dica="Mínimo de 8 caracteres."
        value={valores.novaSenha}
        onChangeText={atualizar('novaSenha')}
        erro={erros.novaSenha}
        testID="input-nova-senha"
      />
      <FormField
        label="Confirmar nova senha"
        secureTextEntry
        autoComplete="new-password"
        value={valores.confirmacaoSenha}
        onChangeText={atualizar('confirmacaoSenha')}
        erro={erros.confirmacaoSenha}
        testID="input-confirmacao-senha"
      />
      <Botao titulo="Alterar senha" onPress={salvar} carregando={enviando} testID="botao-alterar-senha" />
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
  tituloSecao: {
    fontSize: 16,
    fontWeight: '700',
    color: THEME.colors.textMain,
    marginBottom: 14,
  },
});
