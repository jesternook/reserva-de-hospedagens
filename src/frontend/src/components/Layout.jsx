import { NavLink, Link, Outlet } from 'react-router-dom'
import { useAuth } from '../auth/useAuth'
import MenuConta from './MenuConta'

export default function Layout() {
  const { autenticado, usuario } = useAuth()
  const podeGerenciarHospedagens =
    autenticado && usuario?.perfil === 'PROPRIETARIO'
  const podeRealizarReservas = autenticado && usuario?.perfil === 'HOSPEDE'


  return (
    <div className="app">
      <header className="app-header">
        <Link to="/" className="app-brand" title="Início" aria-label="Início">
          <img src="/logo.png?v=2" alt="Logo Hospedagens" className="app-brand-logo" />
        </Link>
        <nav className="app-nav" aria-label="Principal">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
            Início
          </NavLink>
          {podeGerenciarHospedagens && (
            <NavLink
              to="/gestao-hospedagens"
              className={({ isActive }) => (isActive ? 'active' : '')}
            >
              Minhas Hospedagens
            </NavLink>
          )}

          {podeRealizarReservas && (
            <NavLink
              to="/reservas"
              className={({ isActive }) => (isActive ? 'active' : '')}
            >
              Minhas Reservas
            </NavLink>
          )}
        </nav>
        <MenuConta />
      </header>
      <main className="app-main">
        <Outlet />
      </main>
      <footer className="app-footer">
        <p>PUC Minas — Desenvolvimento de Aplicações Distribuídas · 2026/2</p>
      </footer>
    </div>
  )
}
