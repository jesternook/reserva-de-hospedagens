import { useEffect, useState } from "react";
import { useAuth } from "../../auth/useAuth";
import Alert from "../../components/Alert";
import Button from "../../components/Button";
import { extrairErro } from "../../services/api";
import { obterUsuario } from "../../services/usuarioService";
import { ROTULO_PERFIL } from "../../utils/perfil";
import AlterarSenhaForm from "./AlterarSenhaForm";
import DadosPessoaisForm from "./DadosPessoaisForm";
import ExcluirContaSecao from "./ExcluirContaSecao";

export default function Conta() {
  const { usuario: resumo } = useAuth();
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
      <p className="estado" role="status">
        Carregando sua conta…
      </p>
    );
  }

  if (erroCarregamento || !usuario) {
    return (
      <div className="estado">
        <Alert tipo="erro">{erroCarregamento ?? "Não foi possível carregar sua conta."}</Alert>
        <Button type="button" variante="secundario" onClick={tentarNovamente}>
          Tentar novamente
        </Button>
      </div>
    );
  }

  return (
    <div className="conta">
      <header className="conta__cabecalho">
        <h1>Minha conta</h1>
        <p>
          Perfil: <span className="etiqueta">{ROTULO_PERFIL[usuario.perfil]}</span>
        </p>
      </header>

      <DadosPessoaisForm usuario={usuario} onAtualizado={setUsuario} />
      <AlterarSenhaForm usuarioId={usuario.id} />
      <ExcluirContaSecao usuarioId={usuario.id} />
    </div>
  );
}
