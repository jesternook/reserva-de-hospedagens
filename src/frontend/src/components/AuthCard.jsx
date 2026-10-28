export default function AuthCard({ titulo, subtitulo, children }) {
  return (
    <section className="auth-card" aria-labelledby="auth-card-titulo">
      <header className="auth-card__cabecalho">
        <h1 id="auth-card-titulo" className="auth-card__titulo">
          {titulo}
        </h1>
        {subtitulo && <p className="auth-card__subtitulo">{subtitulo}</p>}
      </header>
      {children}
    </section>
  );
}
