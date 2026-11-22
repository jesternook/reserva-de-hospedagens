import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { definirTratadorSessaoExpirada } from '../services/api';
import { AuthContext } from './AuthContext';
import { lerSessao, limparSessao, salvarSessao } from './sessao';

export default function AuthProvider({ children }) {
  const [sessao, setSessao] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    let ativo = true;
    lerSessao()
      .then((restaurada) => {
        if (ativo) setSessao(restaurada);
      })
      .finally(() => {
        if (ativo) setCarregando(false);
      });
    return () => {
      ativo = false;
    };
  }, []);

  const sair = useCallback(() => {
    limparSessao();
    setSessao(null);
  }, []);

  const entrar = useCallback((resposta) => {
    const nova = {
      token: resposta.token,
      usuario: resposta.usuario,
      expiraEm: Date.now() + resposta.expiresIn * 1000,
    };
    salvarSessao(nova);
    setSessao(nova);
  }, []);

  const atualizarUsuario = useCallback((dados) => {
    setSessao((anterior) => {
      if (!anterior) return anterior;
      const atualizada = { ...anterior, usuario: { ...anterior.usuario, ...dados } };
      salvarSessao(atualizada);
      return atualizada;
    });
  }, []);

  useEffect(() => {
    definirTratadorSessaoExpirada(sair);
    return () => definirTratadorSessaoExpirada(null);
  }, [sair]);

  useEffect(() => {
    if (!sessao) return undefined;
    const temporizador = setTimeout(sair, Math.max(sessao.expiraEm - Date.now(), 0));
    return () => clearTimeout(temporizador);
  }, [sessao, sair]);

  const valor = useMemo(
    () => ({
      usuario: sessao?.usuario ?? null,
      autenticado: sessao !== null,
      carregando,
      entrar,
      sair,
      atualizarUsuario,
    }),
    [sessao, carregando, entrar, sair, atualizarUsuario]
  );

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>;
}
