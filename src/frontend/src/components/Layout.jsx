import { NavLink, Link, Outlet } from 'react-router-dom'
import MenuConta from './MenuConta'

export default function Layout() {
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
          <NavLink
            to="/gestao-hospedagens"
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            Minhas Hospedagens
          </NavLink>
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
