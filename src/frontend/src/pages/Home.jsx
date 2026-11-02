// import { Link } from 'react-router-dom'
// import { useAuth } from '../auth/useAuth'
// import { ROTULO_PERFIL, primeiroNome } from '../utils/perfil'
import {useState} from "react";
import {useBuscaHospedagens} from "../hooks/useBuscaHospedagens.js";
import ListaHospedagens from "../components/busca/ListaHospedagens.jsx";
import Paginacao from "../components/busca/Paginacao.jsx";
import FiltrosHospedagem from "../components/busca/FiltrosHospedagem.jsx";

export default function Home() {
  // const { usuario, autenticado } = useAuth()

  const [filtros, setFiltros] = useState(null)
  const [pagina, setPagina] = useState(1)
  const filtrosBusca = filtros ?? {}

  const {
    hospedagens,
    totalRegistros,
    carregando,
    erro,
    tamanhoPagina,
  } = useBuscaHospedagens(filtrosBusca, pagina)


  function buscar(novosFiltros) {
    setPagina(1)
    setFiltros(novosFiltros)
  }

  function mudarPagina(novaPagina) {
    setPagina(novaPagina)

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  return (
    <main className="home">
      <section className="home__destaque">
        <h1 className="home-title">Encontre sua hospedagem</h1>

        <FiltrosHospedagem onBuscar={buscar} />

        {/* {!autenticado && (
          <div className="home__acoes">
            <Link to="/cadastro" className="botao botao--primario">
              Criar conta
            </Link>
            <Link to="/login" className="botao botao--secundario">
              Entrar
            </Link>
          </div>
        )} */}
      </section>

      {/* {autenticado && usuario && (
        <section className="card card-body" aria-labelledby="painel-titulo">
          <h2 id="painel-titulo">Olá, {primeiroNome(usuario.nome)}</h2>
          <p>
            Você está conectado como <strong>{ROTULO_PERFIL[usuario.perfil]}</strong>.
          </p>
          <div className="grid-cards">
            <Link to="/conta" className="card">
              <h3>Minha conta</h3>
              <p>Atualize seu nome e e-mail, troque a senha ou exclua a conta.</p>
            </Link>
            <div className="card cartao--inativo">
              <h3>{usuario.perfil === 'PROPRIETARIO' ? 'Minhas hospedagens' : 'Minhas reservas'}</h3>
            </div>
          </div>
        </section>
      )} */}

      <section>
        {filtros && (
            <h4 className="home-subtitle">
              {totalRegistros} hospedagem(ns) encontrada(s)
            </h4>
        )}

        <ListaHospedagens
          hospedagens={hospedagens}
          carregando={carregando}
          erro={erro}
          periodoSelecionado={filtros ?? {}}
        />

        <Paginacao
          pagina={pagina}
          totalRegistros={totalRegistros}
          tamanhoPagina={tamanhoPagina}
          onPaginaChange={mudarPagina}
        />
      </section>
    </main>
  )
}
