import {useState} from "react";

const filtrosVazios = {
    cidade: '',
    estado: '',
    checkIn: '',
    checkOut: '',
    precoMinimo: '',
    precoMaximo: '',
    capacidadeHospedes: '',
}

function removerCamposVazios(filtros) {
    return Object.fromEntries(
        Object.entries(filtros).filter(([, valor]) => {
            return valor !== '' && valor !== null && valor !== undefined
        })
    )
}

export default function FormularioBusca({ onBuscar }) {
    const [filtros, setFiltros] = useState(filtrosVazios)
    const [erro, setErro] = useState('')

    function alterarCampo(event) {
        const { name, value } = event.target

        setFiltros((estadoAtual) => ({
            ...estadoAtual,
            [name]: value,
        }))
    }

    function validar() {
        if (
            filtros.checkIn &&
            filtros.checkOut &&
            filtros.checkOut <= filtros.checkIn
        ) {
            return 'O check-out deve ser posterior ao check-in.'
        }

        if (
            filtros.precoMinimo &&
            filtros.precoMaximo &&
            Number(filtros.precoMinimo) > Number(filtros.precoMaximo)
        ) {
            return 'O preço mínimo não pode ser maior que o preço máximo.'
        }

        if (
            filtros.capacidadeHospedes &&
            Number(filtros.capacidadeHospedes) < 1
        ) {
            return 'A quantidade de hóspedes deve ser maior que zero.'
        }

        return ''
    }

    function enviar(event) {
        event.preventDefault()

        const mensagem = validar()

        if (mensagem) {
            setErro(mensagem)
            return
        }

        setErro('')
        onBuscar(removerCamposVazios(filtros))
    }

    function limpar() {
        setFiltros(filtrosVazios)
        setErro('')
        onBuscar({})
    }

    return (
        <form onSubmit={enviar} className="seach-form">
            <div className={"seach-form__grid"}>
                <label>
                    Cidade
                    <input
                        name="cidade"
                        value={filtros.cidade}
                        onChange={alterarCampo}
                        placeholder="Ex.: Belo Horizonte"
                    />
                </label>

                <label>
                    Estado
                    <input
                        name="estado"
                        value={filtros.estado}
                        onChange={alterarCampo}
                        maxLength={2}
                        placeholder="MG"
                    />
                </label>

                <label>
                    Check-in
                    <input
                        type="date"
                        name="checkIn"
                        value={filtros.checkIn}
                        onChange={alterarCampo}
                    />
                </label>

                <label>
                    Check-out
                    <input
                        type="date"
                        name="checkOut"
                        value={filtros.checkOut}
                        onChange={alterarCampo}
                    />
                </label>

                <label>
                    Hóspedes
                    <input
                        type="number"
                        name="capacidadeHospedes"
                        min="1"
                        value={filtros.capacidadeHospedes}
                        onChange={alterarCampo}
                    />
                </label>

                <label>
                    Preço mínimo
                    <input
                        type="number"
                        name="precoMinimo"
                        min="0"
                        step="0.01"
                        value={filtros.precoMinimo}
                        onChange={alterarCampo}
                    />
                </label>

                <label>
                    Preço máximo
                    <input
                        type="number"
                        name="precoMaximo"
                        min="0"
                        step="0.01"
                        value={filtros.precoMaximo}
                        onChange={alterarCampo}
                    />
                </label>
            </div>

            {erro && <p className="form-error">{erro}</p>}

            <div className="search-form__actions">
                <button type="submit">Buscar hospedagens</button>

                <button type="button" onClick={limpar}>
                    Limpar filtros
                </button>
            </div>
        </form>
    )




}