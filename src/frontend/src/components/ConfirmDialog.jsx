import { useEffect, useRef } from "react";
import Button from "./Button";

export default function ConfirmDialog({ aberto, titulo, children, rotuloConfirmar, carregando = false, onConfirmar, onCancelar }) {
  const botaoCancelar = useRef(null);

  useEffect(() => {
    if (!aberto) return undefined;
    botaoCancelar.current?.focus();
    const aoTeclar = (evento) => {
      if (evento.key === "Escape" && !carregando) onCancelar();
    };
    document.addEventListener("keydown", aoTeclar);
    return () => document.removeEventListener("keydown", aoTeclar);
  }, [aberto, carregando, onCancelar]);

  if (!aberto) return null;

  return (
    <div className="modal__fundo" onClick={carregando ? undefined : onCancelar}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-titulo" onClick={(evento) => evento.stopPropagation()}>
        <h2 id="modal-titulo" className="modal__titulo">
          {titulo}
        </h2>
        <div className="modal__corpo">{children}</div>
        <div className="modal__acoes">
          <Button ref={botaoCancelar} type="button" variante="secundario" onClick={onCancelar} disabled={carregando}>
            Cancelar
          </Button>
          <Button type="button" variante="perigo" onClick={onConfirmar} carregando={carregando}>
            {rotuloConfirmar}
          </Button>
        </div>
      </div>
    </div>
  );
}
