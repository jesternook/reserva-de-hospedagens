import { useState } from "react"

const IMAGEM_PLACEHOLDER = '../../assets/hospedagem-placeholder.png'

export default function GaleriaHospedagem({ 
    fotoCapa,
    fotos = [],
    titulo,
}) {
    const imagensValidas = [fotoCapa, ...fotos,].filter(Boolean)

    const imagens = imagensValidas.length > 0 ? [...new Set(imagensValidas)] : [IMAGEM_PLACEHOLDER]

    const [imagemSelecionada, setImagemSelecionada] = useState(null)
    const imagemAtual = imagens.includes(imagemSelecionada)
        ? imagemSelecionada
        : imagens[0]

    return (
        <section 
            className="card card-body galeria-hospedagem"
            aria-label={`Imagens de ${titulo}`}>

                <img 
                    src={imagemAtual}
                    alt={titulo}
                    className="galeria-imagem-principal"
                />

                <div className="galeria-miniaturas">
                    {imagens.map((imagem, indice) => (
                        <button
                            key={`${imagem}-${indice}`}
                            type="button"
                            className="btn btn-outline"
                            aria-label={`Visualizar imagem ${indice +1}`}
                            aria-pressed={imagemAtual === imagem}
                            onClick={() => setImagemSelecionada(imagem)}
                        >
                            <img
                                src={imagem}
                                alt=""
                                className="galeria-miniatura-imagem"
                            />
                        </button>
                    ))}
                </div>
        </section>
    )
}