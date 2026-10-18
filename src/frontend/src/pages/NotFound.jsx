import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section>
      <h1>Página não encontrada</h1>
      <p>
        O endereço acessado não existe. <Link to="/">Voltar ao início</Link>
      </p>
    </section>
  )
}
