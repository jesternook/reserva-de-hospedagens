import { Link, Outlet } from 'react-router-dom'

export default function Layout() {
  return (
    <div className="app">
      <header className="app-header">
        <Link to="/" className="app-brand">
          Reserva de Hospedagens
        </Link>
        <nav className="app-nav">
          <Link to="/">Início</Link>
        </nav>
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
