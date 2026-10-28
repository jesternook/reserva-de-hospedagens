import { startTransition, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/useAuth";
import Alert from "../components/Alert";
import AuthCard from "../components/AuthCard";
import Button from "../components/Button";
import FormField from "../components/FormField";
import { extrairErro } from "../services/api";
import { login } from "../services/authService";
import { cadastrarUsuario } from "../services/usuarioService";
import { DESCRICAO_PERFIL, ROTULO_PERFIL } from "../utils/perfil";
import {
  mapearDetalhesParaCampos,
  somenteErros,
  validarConfirmacaoSenha,
  validarEmail,
  validarNome,
  validarSenha,
} from "../utils/validacao";

const PERFIS = ["HOSPEDE", "PROPRIETARIO"];

export default function Cadastro() {
  const { entrar } = useAuth();
  const navigate = useNavigate();

  const [etapa, setEtapa] = useState("perfil");
  const [perfil, setPerfil] = useState("");
  const [valores, setValores] = useState({ nome: "", email: "", senha: "", confirmacaoSenha: "" });
  const [erros, setErros] = useState({});
  const [erroGeral, setErroGeral] = useState(null);
  const [enviando, setEnviando] = useState(false);

  const atualizar = (campo) => (evento) => {
    setValores((anterior) => ({ ...anterior, [campo]: evento.target.value }));
    setErros((anterior) => ({ ...anterior, [campo]: "" }));
  };

  const continuar = (evento) => {
    evento.preventDefault();
    if (!perfil) {
      setErros({ perfil: "Escolha como você quer usar a plataforma." });
      return;
    }
    setErros({});
    setEtapa("dados");
  };

  const finalizar = async (evento) => {
    evento.preventDefault();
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
      if (codigo === "EMAIL_JA_CADASTRADO") {
        setErros({ email: mensagem });
      } else if (codigo === "DADOS_INVALIDOS") {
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
      startTransition(() => {
        entrar(resposta);
        navigate("/", { replace: true });
      });
    } catch {
      navigate("/login", { replace: true, state: { aviso: "Conta criada com sucesso. Entre com seu e-mail e senha." } });
    }
  };

  if (etapa === "perfil") {
    return (
      <AuthCard titulo="Criar conta" subtitulo="Como você quer usar a plataforma?">
        <form onSubmit={continuar} noValidate className="formulario">
          <fieldset className="opcoes" aria-describedby={erros.perfil ? "perfil-erro" : undefined}>
            <legend className="visualmente-oculto">Tipo de conta</legend>
            {PERFIS.map((opcao) => (
              <label key={opcao} className={["opcao", perfil === opcao ? "opcao--selecionada" : ""].join(" ")}>
                <input
                  type="radio"
                  name="perfil"
                  value={opcao}
                  checked={perfil === opcao}
                  onChange={() => {
                    setPerfil(opcao);
                    setErros({});
                  }}
                />
                <span className="opcao__titulo">{ROTULO_PERFIL[opcao]}</span>
                <span className="opcao__descricao">{DESCRICAO_PERFIL[opcao]}</span>
              </label>
            ))}
          </fieldset>
          {erros.perfil && (
            <p id="perfil-erro" className="campo__erro" role="alert">
              {erros.perfil}
            </p>
          )}
          <Button type="submit" largura="total">
            Continuar
          </Button>
        </form>
        <p className="auth-card__rodape">
          Já tem conta? <Link to="/login">Entrar</Link>
        </p>
      </AuthCard>
    );
  }

  return (
    <AuthCard titulo={`Cadastro de ${ROTULO_PERFIL[perfil]}`} subtitulo="Preencha seus dados para concluir.">
      {erroGeral && <Alert tipo="erro">{erroGeral}</Alert>}

      <form onSubmit={finalizar} noValidate className="formulario">
        <FormField id="nome" label="Nome completo" autoComplete="name" value={valores.nome} onChange={atualizar("nome")} erro={erros.nome} required />
        <FormField id="email" label="E-mail" type="email" autoComplete="email" value={valores.email} onChange={atualizar("email")} erro={erros.email} required />
        <FormField
          id="senha"
          label="Senha"
          type="password"
          autoComplete="new-password"
          dica="Mínimo de 8 caracteres."
          value={valores.senha}
          onChange={atualizar("senha")}
          erro={erros.senha}
          required
        />
        <FormField
          id="confirmacaoSenha"
          label="Confirmar senha"
          type="password"
          autoComplete="new-password"
          value={valores.confirmacaoSenha}
          onChange={atualizar("confirmacaoSenha")}
          erro={erros.confirmacaoSenha}
          required
        />
        <div className="formulario__acoes">
          <Button type="button" variante="secundario" onClick={() => setEtapa("perfil")} disabled={enviando}>
            Voltar
          </Button>
          <Button type="submit" carregando={enviando}>
            Finalizar
          </Button>
        </div>
      </form>
    </AuthCard>
  );
}
