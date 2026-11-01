import { Link } from 'react-router-dom'
import { useAuth } from '../auth/useAuth'
import { ROTULO_PERFIL, primeiroNome } from '../utils/perfil'

export default function Home() {
  const { usuario, autenticado } = useAuth()

  return (
    <div className="home">
      <section className="home__destaque">
        <h1>Sistema de Reserva de Hospedagens</h1>
        <p>
          Encontre e reserve hospedagens de forma simples. As telas de busca e
          gerenciamento serão adicionadas nas próximas tarefas da Etapa 3.
        </p>
        {!autenticado && (
          <div className="home__acoes">
            <Link to="/cadastro" className="botao botao--primario">
              Criar conta
            </Link>
            <Link to="/login" className="botao botao--secundario">
              Entrar
            </Link>
          </div>
        )}
      </section>

      {autenticado && usuario && (
        <section className="painel" aria-labelledby="painel-titulo">
          <h2 id="painel-titulo">Olá, {primeiroNome(usuario.nome)}</h2>
          <p>
            Você está conectado como <strong>{ROTULO_PERFIL[usuario.perfil]}</strong>.
          </p>
          <div className="cartoes">
            <Link to="/conta" className="cartao">
              <h3>Minha conta</h3>
              <p>Atualize seu nome e e-mail, troque a senha ou exclua a conta.</p>
            </Link>
            {usuario.perfil === 'PROPRIETARIO' ? (
              <Link to="/gestao-hospedagens" className="cartao">
                <h3>Minhas hospedagens</h3>
                <p>Gerencie seus imóveis, cadastre novas propriedades e controle datas.</p>
              </Link>
            ) : (
              <div className="cartao cartao--inativo">
                <h3>Minhas reservas</h3>
                <p>Em breve: módulo em desenvolvimento nas próximas tarefas da Etapa 3.</p>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  )
}
