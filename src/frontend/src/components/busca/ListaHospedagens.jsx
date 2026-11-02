import CardHospedagem from "./CardHospedagem.jsx";

export default function ListaHospedagens( { hospedagens, carregando, erro, periodoSelecionado = {} }) {
    if (carregando) {
        return (
            <p className="form-hint estado-lista">
                Carregando hospedagens...
            </p>
        )
    }

    if (erro) {
        return (
            <p className="form-error estado-lista">
                {erro}
            </p>
        )
    }

    if (!hospedagens.length) {
        return (
            <p className="form-hint estado-lista">
                Nenhuma hospedagem encontrada.
            </p>
        )
    }

    return (
        <section className="grid-cards">
            {hospedagens.map((hospedagem) => (
                <CardHospedagem
                    key={hospedagem.id}
                    hospedagem={hospedagem}
                    periodoSelecionado={periodoSelecionado}
                />
            ))}
        </section>
    )
}