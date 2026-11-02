import {useState} from "react";
import {useLocalidades} from "../../hooks/useLocalidades.js";

export default function CampoLocalizacao({ valor, onChange }) {
    const [termo, setTermo] = useState(valor?.localidade ?? '')
    const [mostrarSugestoes, setMostrarSugestoes] = useState(false)

    const {
        sugestoes,
        carregando,
        erro
    } = useLocalidades(termo)

    function alterarTermo(evento) {
        const novoTermo = evento.target.value

        setTermo(novoTermo)
        setMostrarSugestoes(true)

        onChange({
            localidade: novoTermo,
            cidade: '',
            estado: '',
        })
    }

    function selecionarLocalidade(municipio) {
        const localidade = `${municipio.cidade}, ${municipio.estado}`

        setTermo(localidade)
        setMostrarSugestoes(false)

        onChange({
            localidade,
            cidade: municipio.cidade,
            estado: municipio.estado,
        })
    }

    return (
        <div className="form-group campo-localizacao">
            <label htmlFor="localizacao" className="form-label">Onde</label>

            <input
                id="localizacao"
                type="text"
                value={termo}
                placeholder="Busque o destino"
                autoComplete="off"
                onChange={alterarTermo}
                onFocus={() => setMostrarSugestoes(true)}
                className="form-control"
            />

            {carregando && termo.length >= 2 && (
                <span className="form-hint">
                    Carregando localidades...
                </span>
            )}

            {erro && (
                <span className="form-error">
                    {erro}
                </span>
            )}

            {mostrarSugestoes && sugestoes.length > 0 && (
                <ul className="lista-sugestoes">
                    {sugestoes.map((municipio) => (
                        <li key={municipio.id}>
                            <button type='button'
                                    onClick={() => selecionarLocalidade(municipio)}
                            >
                                {municipio.cidade}, {municipio.estado}

                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}