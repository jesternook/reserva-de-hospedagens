import { startTransition, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../auth/useAuth";
import Alert from "../../components/Alert";
import Button from "../../components/Button";
import ConfirmDialog from "../../components/ConfirmDialog";
import { extrairErro } from "../../services/api";
import { excluirUsuario } from "../../services/usuarioService";

export default function ExcluirContaSecao({ usuarioId }) {
  const { sair } = useAuth();
  const navigate = useNavigate();
  const [confirmando, setConfirmando] = useState(false);
  const [erro, setErro] = useState(null);
  const [excluindo, setExcluindo] = useState(false);

  const excluir = async () => {
    setExcluindo(true);
    setErro(null);
    try {
      await excluirUsuario(usuarioId);
      startTransition(() => {
        sair();
        navigate("/login", { replace: true, state: { aviso: "Sua conta foi excluída." } });
      });
    } catch (e) {
      setErro(extrairErro(e).mensagem);
      setConfirmando(false);
      setExcluindo(false);
    }
  };

  return (
    <section className="secao secao--perigo" aria-labelledby="excluir-titulo">
      <h2 id="excluir-titulo">Excluir conta</h2>
      <p>
        A exclusão é definitiva: seus dados pessoais são removidos e você deixa de acessar a plataforma. Reservas
        confirmadas e hospedagens cadastradas precisam ser encerradas antes.
      </p>
      {erro && <Alert tipo="erro">{erro}</Alert>}
      <Button type="button" variante="perigo" onClick={() => setConfirmando(true)}>
        Excluir minha conta
      </Button>

      <ConfirmDialog
        aberto={confirmando}
        titulo="Excluir conta?"
        rotuloConfirmar="Sim, excluir"
        carregando={excluindo}
        onConfirmar={excluir}
        onCancelar={() => setConfirmando(false)}
      >
        <p>Esta ação não pode ser desfeita. Deseja realmente excluir sua conta?</p>
      </ConfirmDialog>
    </section>
  );
}
