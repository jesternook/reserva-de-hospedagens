import { useState } from "react";
import { useAuth } from "../../auth/useAuth";
import Alert from "../../components/Alert";
import Button from "../../components/Button";
import FormField from "../../components/FormField";
import { extrairErro } from "../../services/api";
import { atualizarUsuario as atualizarUsuarioNaApi } from "../../services/usuarioService";
import { mapearDetalhesParaCampos, somenteErros, validarEmail, validarNome } from "../../utils/validacao";

export default function DadosPessoaisForm({ usuario, onAtualizado }) {
  const { atualizarUsuario } = useAuth();
  const [valores, setValores] = useState({ nome: usuario.nome, email: usuario.email });
  const [erros, setErros] = useState({});
  const [mensagem, setMensagem] = useState(null);
  const [enviando, setEnviando] = useState(false);

  const alterado = valores.nome.trim() !== usuario.nome || valores.email.trim() !== usuario.email;

  const atualizar = (campo) => (evento) => {
    setValores((anterior) => ({ ...anterior, [campo]: evento.target.value }));
    setErros((anterior) => ({ ...anterior, [campo]: "" }));
    setMensagem(null);
  };

  const salvar = async (evento) => {
    evento.preventDefault();
    setMensagem(null);

    const validacao = somenteErros({ nome: validarNome(valores.nome), email: validarEmail(valores.email) });
    if (Object.keys(validacao).length > 0) {
      setErros(validacao);
      return;
    }

    setEnviando(true);
    try {
      const atualizado = await atualizarUsuarioNaApi(usuario.id, { nome: valores.nome.trim(), email: valores.email.trim() });
      onAtualizado(atualizado);
      atualizarUsuario({ nome: atualizado.nome });
      setValores({ nome: atualizado.nome, email: atualizado.email });
      setMensagem({ tipo: "sucesso", texto: "Dados atualizados com sucesso." });
    } catch (erro) {
      const { codigo, mensagem: texto, detalhes } = extrairErro(erro);
      if (codigo === "EMAIL_JA_CADASTRADO") {
        setErros({ email: texto });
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
    <section className="secao" aria-labelledby="dados-titulo">
      <h2 id="dados-titulo">Dados pessoais</h2>
      {mensagem && <Alert tipo={mensagem.tipo}>{mensagem.texto}</Alert>}
      <form onSubmit={salvar} noValidate className="formulario">
        <FormField id="nome" label="Nome completo" autoComplete="name" value={valores.nome} onChange={atualizar("nome")} erro={erros.nome} required />
        <FormField id="email" label="E-mail" type="email" autoComplete="email" value={valores.email} onChange={atualizar("email")} erro={erros.email} required />
        <div className="formulario__acoes">
          <Button type="submit" carregando={enviando} disabled={!alterado}>
            Salvar alterações
          </Button>
        </div>
      </form>
    </section>
  );
}
