import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { THEME } from '../../constants/theme';
import { useAuth } from '../../auth/useAuth';
import Alerta from '../../components/Alerta';
import Botao from '../../components/Botao';
import FormField from '../../components/FormField';
import { extrairErro } from '../../services/api';
import { atualizarUsuario as atualizarUsuarioNaApi } from '../../services/usuarioService';
import { mapearDetalhesParaCampos, somenteErros, validarEmail, validarNome } from '../../utils/validacao';

export default function DadosPessoaisForm({ usuario, onAtualizado }) {
  const { atualizarUsuario } = useAuth();
  const [valores, setValores] = useState({ nome: usuario.nome, email: usuario.email });
  const [erros, setErros] = useState({});
  const [mensagem, setMensagem] = useState(null);
  const [enviando, setEnviando] = useState(false);

  const alterado = valores.nome.trim() !== usuario.nome || valores.email.trim() !== usuario.email;

  const atualizar = (campo) => (texto) => {
    setValores((anterior) => ({ ...anterior, [campo]: texto }));
    setErros((anterior) => ({ ...anterior, [campo]: '' }));
    setMensagem(null);
  };

  const salvar = async () => {
    setMensagem(null);

    const validacao = somenteErros({ nome: validarNome(valores.nome), email: validarEmail(valores.email) });
    if (Object.keys(validacao).length > 0) {
      setErros(validacao);
      return;
    }

    setEnviando(true);
    try {
      const atualizado = await atualizarUsuarioNaApi(usuario.id, {
        nome: valores.nome.trim(),
        email: valores.email.trim(),
      });
      onAtualizado(atualizado);
      atualizarUsuario({ nome: atualizado.nome });
      setValores({ nome: atualizado.nome, email: atualizado.email });
      setMensagem({ tipo: 'sucesso', texto: 'Dados atualizados com sucesso.' });
    } catch (erro) {
      const { codigo, mensagem: texto, detalhes } = extrairErro(erro);
      if (codigo === 'EMAIL_JA_CADASTRADO') {
        setErros({ email: texto });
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
    <View style={styles.secao} testID="secao-dados-pessoais">
      <Text style={styles.tituloSecao}>Dados pessoais</Text>
      {mensagem && <Alerta tipo={mensagem.tipo}>{mensagem.texto}</Alerta>}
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
      <Botao
        titulo="Salvar alterações"
        onPress={salvar}
        carregando={enviando}
        disabled={!alterado}
        testID="botao-salvar-dados"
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
  tituloSecao: {
    fontSize: 16,
    fontWeight: '700',
    color: THEME.colors.textMain,
    marginBottom: 14,
  },
});
