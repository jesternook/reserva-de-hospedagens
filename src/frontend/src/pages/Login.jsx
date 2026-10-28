import { startTransition, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/useAuth";
import Alert from "../components/Alert";
import AuthCard from "../components/AuthCard";
import Button from "../components/Button";
import FormField from "../components/FormField";
import { extrairErro } from "../services/api";
import { login } from "../services/authService";
import { mapearDetalhesParaCampos, somenteErros, validarEmail, validarSenhaObrigatoria } from "../utils/validacao";

export default function Login() {
  const { entrar } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const estado = location.state ?? {};
  const destino = estado.de && estado.de !== "/login" ? estado.de : "/";

  const [valores, setValores] = useState({ email: "", senha: "" });
  const [erros, setErros] = useState({});
  const [erroGeral, setErroGeral] = useState(null);
  const [enviando, setEnviando] = useState(false);

  const atualizar = (campo) => (evento) => {
    setValores((anterior) => ({ ...anterior, [campo]: evento.target.value }));
    setErros((anterior) => ({ ...anterior, [campo]: "" }));
  };

  const enviar = async (evento) => {
    evento.preventDefault();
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
      startTransition(() => {
        entrar(resposta);
        navigate(destino, { replace: true });
      });
    } catch (erro) {
      const { codigo, mensagem, detalhes } = extrairErro(erro);
      if (codigo === "DADOS_INVALIDOS") setErros(mapearDetalhesParaCampos(detalhes));
      setErroGeral(mensagem);
      setEnviando(false);
    }
  };

  return (
    <AuthCard titulo="Entrar" subtitulo="Acesse sua conta para reservar ou gerenciar hospedagens.">
      {estado.aviso && <Alert tipo="info">{estado.aviso}</Alert>}
      {erroGeral && <Alert tipo="erro">{erroGeral}</Alert>}

      <form onSubmit={enviar} noValidate className="formulario">
        <FormField id="email" label="E-mail" type="email" autoComplete="email" value={valores.email} onChange={atualizar("email")} erro={erros.email} required />
        <FormField
          id="senha"
          label="Senha"
          type="password"
          autoComplete="current-password"
          value={valores.senha}
          onChange={atualizar("senha")}
          erro={erros.senha}
          required
        />
        <Button type="submit" largura="total" carregando={enviando}>
          Entrar
        </Button>
      </form>

      <p className="auth-card__rodape">
        Ainda não tem conta? <Link to="/cadastro">Criar conta</Link>
      </p>
    </AuthCard>
  );
}
