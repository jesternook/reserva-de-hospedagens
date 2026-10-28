import { startTransition, useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/useAuth";
import { primeiroNome } from "../utils/perfil";

export default function MenuConta() {
  const { usuario, autenticado, sair } = useAuth();
  const navigate = useNavigate();
  const [aberto, setAberto] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!aberto) return undefined;
    const aoClicarFora = (evento) => {
      if (menuRef.current && !menuRef.current.contains(evento.target)) setAberto(false);
    };
    const aoTeclar = (evento) => {
      if (evento.key === "Escape") setAberto(false);
    };
    document.addEventListener("mousedown", aoClicarFora);
    document.addEventListener("keydown", aoTeclar);
    return () => {
      document.removeEventListener("mousedown", aoClicarFora);
      document.removeEventListener("keydown", aoTeclar);
    };
  }, [aberto]);

  if (!autenticado || !usuario) {
    return (
      <nav className="cabecalho__acoes" aria-label="Acesso">
        <Link to="/login" className="botao botao--secundario">
          Entrar
        </Link>
        <Link to="/cadastro" className="botao botao--primario">
          Criar conta
        </Link>
      </nav>
    );
  }

  const encerrarSessao = () => {
    setAberto(false);
    startTransition(() => {
      sair();
      navigate("/", { replace: true });
    });
  };

  return (
    <div className="menu" ref={menuRef}>
      <span className="menu__saudacao">Olá, {primeiroNome(usuario.nome)}</span>
      <button
        type="button"
        className="menu__botao"
        aria-label="Abrir menu da conta"
        aria-haspopup="menu"
        aria-expanded={aberto}
        onClick={() => setAberto((valor) => !valor)}
      >
        <span className="menu__icone" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>
      {aberto && (
        <ul className="menu__lista" role="menu">
          <li role="none">
            <NavLink to="/conta" role="menuitem" className="menu__item" onClick={() => setAberto(false)}>
              Minha conta
            </NavLink>
          </li>
          <li role="none">
            <button type="button" role="menuitem" className="menu__item" onClick={encerrarSessao}>
              Sair
            </button>
          </li>
        </ul>
      )}
    </div>
  );
}
