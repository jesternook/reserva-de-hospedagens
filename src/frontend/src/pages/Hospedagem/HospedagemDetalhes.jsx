import { Link, useParams, useSearchParams } from "react-router-dom";
import { useHospedagem } from "../../hooks/useHospedagem";
import GaleriaHospedagem from "../../components/hospedagem/GaleriaHospedagem";
import CalendarioDisponibilidade from "../../components/hospedagem/CalendarioDisponibilidade";

export default function HospedagemDetalhes() {
    const { id } = useParams()
    const [searchParams] = useSearchParams()

    const {
        hospedagem,
        carregando, 
        erro,
    } = useHospedagem(id)

    const periodoInicial = {
        checkIn: searchParams.get('checkIn') ?? '',
        checkOut: searchParams.get('checkOut') ?? '',
        capacidadeHospedes: searchParams.get('capacidadeHospedes') ?? '1',
    }

    if (carregando) {
        return (
            <main className="estado-pagina form-hint">
                Carregando hospedagem...
            </main>
        )
    }

    if (erro) {
        return (
            <main className="estado-pagina form-error" role="alert">
                {erro}
            </main>
        )
    }

    if (!hospedagem) {
        return (
            <main className="estado-pagina form-hint">
                Hospedagem não encontrada.
            </main>
        )
    }

    return (
        <main className="pagina-detalhes">
             <Link to="/" className="btn btn-outline">
             Voltar para a busca
             </Link>

                <GaleriaHospedagem
                fotoCapa={hospedagem.fotoCapa}
                fotos={hospedagem.fotos}
                titulo={hospedagem.titulo}
                />

                <div className="detalhes-grade">
                  <section className="card card-body informacoes-hospedagem" aria-labelledby="hospedagem-titulo">
                <h2 id="hospedagem-titulo">
                    {hospedagem.titulo}
                </h2>

                <p className="detalhes-local">
                    {hospedagem.cidade}
                    {hospedagem.estado && `, ${hospedagem.estado}`}
                </p>

                <p className="detalhes-capacidade">
                    Capacidade: {' '}
                    <strong>
                        {hospedagem.capacidadeHospedes}
                    </strong>{' '}
                    hóspede(s)
                </p>

                <p>
                    {hospedagem.descricao}
                </p>

                {hospedagem.totalAvaliacoes > 0 && (
                    <p className="form-hint">
                        Avaliação média:{' '}
                        <strong>
                            {hospedagem.mediaAvaliacao}
                        </strong>{' '}
                        ({hospedagem.totalAvaliacoes}{' '}
                        avaliações)
                    </p>
                )}
              </section>

              <aside className="card card-body reserva-card" aria-labelledby="reserva-titulo">

                <CalendarioDisponibilidade
                    hospedagemId={hospedagem.id}
                    periodoInicial={periodoInicial}
                    capacidadeMaxima={hospedagem.capacidadeHospedes}
                    precoPorNoite={hospedagem.precoPorNoite}
                />

                <button
                    type="button"
                    className="btn btn-primary btn-block"
                    disabled
                    title="Reservar"
                >
                    Reservar
                </button>
              </aside>
            </div>
        </main>
    )
}