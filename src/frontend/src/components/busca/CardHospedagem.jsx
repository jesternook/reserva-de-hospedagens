import {Link} from "react-router-dom";
import { MapPinIcon, UsersIcon } from "../Icons";

export default function CardHospedagem({ hospedagem, periodoSelecionado = {} }) {
    const imagem =
        hospedagem.fotoCapa ??
        hospedagem.fotos?.[0] ??
        '../../assets/hospedagem-placeholder.png'

    const parametros = new URLSearchParams()

    if (periodoSelecionado.checkIn) {
        parametros.set(
            'checkIn',
            periodoSelecionado.checkIn
        )
    }

    if (periodoSelecionado.checkOut) {
        parametros.set(
            'checkOut',
            periodoSelecionado.checkOut
        )
    }

    if (periodoSelecionado.capacidadeHospedes) {
        parametros.set(
            'capacidadeHospedes',
            periodoSelecionado.capacidadeHospedes
        )
    }

    const query = parametros.toString()

    const urlHospedagem = `/hospedagens/${hospedagem.id}` + `${query ? `?${query}` : ''}`

    return (
        <article className="card card-hospedagem">
            <img
                src={imagem}
                alt={hospedagem.titulo}
                className="card-hospedagem-imagem"
            />

            <div className="card-body card-hospedagem-conteudo">
                <h2 className="">{hospedagem.titulo}</h2>

                <div className="card-hospedagem-local">
                    <MapPinIcon size={14}/>
                    <span>
                        {hospedagem.cidade}
                    {hospedagem.estado && `, ${hospedagem.estado}`}
                    </span>
                </div>

                <div className="card-hospedagem-info">
                    <div className="card-hospedagem-preco-tag">
                        <span className="card-hospedagem-preco">
                            R$ {hospedagem.precoPorNoite}
                        </span>
                        <span className="card-hospedagem-periodo">/noite</span>
                    </div>
                </div>

                <div className="card-hospedagem-hospedes">
                    <UsersIcon size={14}/>
                    <span>
                        Até {hospedagem.capacidadeHospedes} hóspedes
                    </span>
                </div>

                <Link
                    to={urlHospedagem}
                    className="btn btn-primary"
                    style={{ marginTop: '1rem' }}
                >
                    Ver hospedagem
                </Link>
            </div>
        </article>
    )
}