import { useState } from "react";
import Alert from "../../components/Alert";
import Button from "../../components/Button";
import FormField from "../../components/FormField";
import { extrairErro } from "../../services/api";
import { alterarSenha } from "../../services/usuarioService";
import {
  mapearDetalhesParaCampos,
  somenteErros,
  validarConfirmacaoSenha,
  validarSenha,
  validarSenhaObrigatoria,
} from "../../utils/validacao";

const VALORES_INICIAIS = { senhaAtual: "", novaSenha: "", confirmacaoSenha: "" };

export default function AlterarSenhaForm({ usuarioId }) {
  const [valores, setValores] = useState(VALORES_INICIAIS);
  const [erros, setErros] = useState({});
  const [mensagem, setMensagem] = useState(null);
  const [enviando, setEnviando] = useState(false);

  const atualizar = (campo) => (evento) => {
    setValores((anterior) => ({ ...anterior, [campo]: evento.target.value }));
    setErros((anterior) => ({ ...anterior, [campo]: "" }));
    setMensagem(null);
  };

  const salvar = async (evento) => {
    evento.preventDefault();
    setMensagem(null);

    const validacao = somenteErros({
      senhaAtual: validarSenhaObrigatoria(valores.senhaAtual, "senha atual"),
      novaSenha: validarSenha(valores.novaSenha, "nova senha"),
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
      setMensagem({ tipo: "sucesso", texto: "Senha alterada com sucesso." });
    } catch (erro) {
      const { codigo, mensagem: texto, detalhes } = extrairErro(erro);
      if (codigo === "SENHA_ATUAL_INCORRETA") {
        setErros({ senhaAtual: texto });
      } else if (codigo === "DADOS_INVALIDOS") {
        setErros(mapearDetalhesParaCampos(detalhes));
      } else {
        setMensagem({ tipo: "erro", texto });
      }
    } finally {
      setEnviando(false);
    }
  };

  return (
    <section className="secao" aria-labelledby="senha-titulo">
      <h2 id="senha-titulo">Alterar senha</h2>
      {mensagem && <Alert tipo={mensagem.tipo}>{mensagem.texto}</Alert>}
      <form onSubmit={salvar} noValidate className="formulario">
        <FormField
          id="senhaAtual"
          label="Senha atual"
          type="password"
          autoComplete="current-password"
          value={valores.senhaAtual}
          onChange={atualizar("senhaAtual")}
          erro={erros.senhaAtual}
          required
        />
        <FormField
          id="novaSenha"
          label="Nova senha"
          type="password"
          autoComplete="new-password"
          dica="Mínimo de 8 caracteres."
          value={valores.novaSenha}
          onChange={atualizar("novaSenha")}
          erro={erros.novaSenha}
          required
        />
        <FormField
          id="confirmacaoSenha"
          label="Confirmar nova senha"
          type="password"
          autoComplete="new-password"
          value={valores.confirmacaoSenha}
          onChange={atualizar("confirmacaoSenha")}
          erro={erros.confirmacaoSenha}
          required
        />
        <div className="formulario__acoes">
          <Button type="submit" carregando={enviando}>
            Alterar senha
          </Button>
        </div>
      </form>
    </section>
  );
}
