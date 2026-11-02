import { useState} from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import {criarDataLocal, formatarDataApi} from "../../utils/datas.js";
import {validacaoFiltrosHospedagem} from "../../utils/validacaoFiltrosHospedagem.js";
import CampoLocalizacao from "./CampoLocalizacao.jsx";
import SearchIcon from '@mui/icons-material/Search';
import Slider from '@mui/material/Slider'

const FILTROS_INICIAIS = {
    cidade: '',
    estado: '',
    checkIn: '',
    checkOut: '',
    capacidadeHospedes: 1,
    precoMinimo: 0,
    precoMaximo: 1000,
}

const LIMITE_INICIAL_PRECO = 1000
const LIMITE_MESES_BUSCA = 12

export default function FiltrosHospedagem({
    filtrosIniciais = {},
    onBuscar
}) {
    const [filtros, setFiltros] = useState({
        ...FILTROS_INICIAIS,
        ...filtrosIniciais
    })

    const [mostrarExtras, setMostrarExtras] = useState(false)
    const [erro, setErro] = useState('')
    const [limiteMaximoPreco, setLimiteMaximoPreco] = useState(LIMITE_INICIAL_PRECO)
    const [precoMinimoDigitado, setPrecoMinimoDigitado] = useState(() =>
        String(filtrosIniciais.precoMinimo ?? FILTROS_INICIAIS.precoMinimo)
    )
    const [precoMaximoDigitado, setPrecoMaximoDigitado] = useState(() =>
        String(filtrosIniciais.precoMaximo ?? FILTROS_INICIAIS.precoMaximo)
    )

    const hoje = new Date()
    hoje.setHours(0, 0, 0, 0)
    const dataCheckIn = criarDataLocal(filtros.checkIn)
    const dataCheckOut = criarDataLocal(filtros.checkOut)
    const limiteDataBusca = new Date(hoje)
    limiteDataBusca.setMonth(limiteDataBusca.getMonth() + LIMITE_MESES_BUSCA)

    const intervaloPreco = [Number(filtros.precoMinimo), Number(filtros.precoMaximo)]

    function atualizarFiltro(campo, valor) {
        setFiltros((estadoAtual) => ({
            ...estadoAtual,
            [campo]: valor,
        }))
    }

    function alterarIntervaloPreco(evento, novoIntervalo) {
        const [novoMinimo, novoMaximo] = novoIntervalo

        atualizarFiltro('precoMinimo', novoMinimo)
        atualizarFiltro('precoMaximo', novoMaximo)
        setPrecoMinimoDigitado(String(novoMinimo))
        setPrecoMaximoDigitado(String(novoMaximo))
    }

    function alterarPrecoMinimo(evento) {
        const texto = evento.target.value
        setPrecoMinimoDigitado(texto)

        if (texto.trim() === '') {
            return
        }

        const valor = Number(texto)
        const precoMaximo = Number(filtros.precoMaximo)

        if (!Number.isFinite(valor) || valor < 0) {
            return
        }

        atualizarFiltro('precoMinimo', Math.min(valor, precoMaximo))
    }

    function alterarPrecoMaximo(evento) {
        const texto = evento.target.value
        setPrecoMaximoDigitado(texto)

        if (texto.trim() === '') {
            return
        }

        const valor = Number(texto)

        if (!Number.isFinite(valor) || valor <= 0) {
            return
        }

        const precoMinimo = Number(filtros.precoMinimo)
        const novoMaximo = Math.max(valor, precoMinimo)

        atualizarFiltro('precoMaximo', novoMaximo)

        if (novoMaximo > limiteMaximoPreco) {
            setLimiteMaximoPreco(novoMaximo)
        }
    }

    function restaurarPrecoMaximoPadrao() {
        const valor = Number(precoMaximoDigitado)

        if (precoMaximoDigitado.trim() !== '' && valor > 0) {
            return
        }

        const precoMinimo = Number(filtros.precoMinimo)
        const novoMaximo = Math.max(LIMITE_INICIAL_PRECO, precoMinimo)

        setPrecoMaximoDigitado(String(novoMaximo))
        setLimiteMaximoPreco(novoMaximo)
        atualizarFiltro('precoMaximo', novoMaximo)
    }

    function alterarLocalidade(localidade) {
        setFiltros((estadoAtual) => ({
            ...estadoAtual,
            ...localidade,
        }))
    }

    function submeter(evento) {
        evento.preventDefault()

        const filtrosFormatados = {
            ...filtros,
            checkIn: formatarDataApi(
                criarDataLocal(filtros.checkIn)
            ),
            checkOut: formatarDataApi(
                criarDataLocal(filtros.checkOut)
            ),
            capacidadeHospedes: Number(filtros.capacidadeHospedes),
            precoMinimo: Number(filtros.precoMinimo),
            precoMaximo: Number(filtros.precoMaximo),
        }

        const validacao = validacaoFiltrosHospedagem(filtrosFormatados)

        if (!validacao.valido) {
            setErro(validacao.erro)
            return
        }

        setErro('')

        onBuscar({
            cidade: filtrosFormatados.cidade,
            estado: filtrosFormatados.estado,
            checkIn: filtrosFormatados.checkIn,
            checkOut: filtrosFormatados.checkOut,
            capacidadeHospedes: filtrosFormatados.capacidadeHospedes,
            precoMinimo: filtrosFormatados.precoMinimo,
            precoMaximo: filtrosFormatados.precoMaximo,
        })
    }

    // function limpar() {
    //     setFiltros(FILTROS_INICIAIS)
            
    //     setPrecoMinimoDigitado(String(FILTROS_INICIAIS.precoMinimo))
    //     setPrecoMaximoDigitado(String(FILTROS_INICIAIS.precoMaximo))
    //     setLimiteMaximoPreco(LIMITE_INICIAL_PRECO)
    //     setErro('')
    
    //     onBuscar({
    //         ...FILTROS_INICIAIS,
    //         pagina: 1
    //     })
    // }


    return (
        <form className="card card-body filtros-card" onSubmit={submeter}>
            <div className="form-row">
                <CampoLocalizacao
                    valor={filtros}
                    onChange={alterarLocalidade}
                />

                <div className="form-group campo-periodo">
                    <label htmlFor="periodo" className="form-label">Quando</label>
                    <DatePicker
                        id="periodo"
                        selected={dataCheckIn}
                        onChange={([inicio, fim]) => {
                            atualizarFiltro("checkIn", inicio ? formatarDataApi(inicio) : "")
                            atualizarFiltro("checkOut", fim ? formatarDataApi(fim) : "")
                        }}
                        startDate={dataCheckIn}
                        endDate={dataCheckOut}
                        selectsRange
                        minDate={hoje}
                        maxDate={limiteDataBusca}
                        dateFormat={"dd/MM/yyyy"}
                        placeholderText="Insira as datas"
                        isClearable
                        monthsShown={2}
                        shouldCloseOnSelect={false}
                        fixedHeight
                        calendarClassName="calendario-hospedagem"
                        popperClassName="calendario-popper"
                        className="input-periodo form-control"
                    />
                </div>


                <div className="form-group">
                    <label htmlFor="capacidadeHospedes" className="form-label">Hóspedes</label>

                    <input
                        id="capacidadeHospedes"
                        type="number"
                        min="1"
                        value={filtros.capacidadeHospedes}
                        onChange={(evento) =>
                            atualizarFiltro('capacidadeHospedes', evento.target.value)}
                        className="form-control"
                        placeholder="Insira número de hóspedes"
                    />
                </div>

                <button
                    type="submit"
                    className="btn btn-primary btn-sm botao-buscar"
                    aria-label="Buscar hospedagens"
                    title="Buscar hospedagens"
                >
                    <SearchIcon fontSize="medium"/>
                </button>
            </div>

            <button
                type="button"
                className="btn btn-outline btn-sm filtros-toggle"
                aria-expanded={mostrarExtras}
                onClick={() =>
                    setMostrarExtras((valorAtual) => !valorAtual)}
            >
                {mostrarExtras ? 'Ocultar filtros' : 'Adicionar filtros'}
            </button>
            

            {mostrarExtras && (
                <div className="form-row">
                    <div className="form-group campo-preco">
                        <label className="form-label">Faixa de preço</label>
                        <Slider 
                            value={intervaloPreco}
                            onChange={alterarIntervaloPreco}
                            valueLabelDisplay="auto"
                            valueLabelFormat={(valor) => `R$ ${valor}`}
                            min={0}
                            max={limiteMaximoPreco}
                            step={10}
                            disableSwap
                            aria-label="Faixa de preço"
                            sx={{ color: 'var(--color-primary)' }}
                        />

                        <div className="preco-valores">
                            <label htmlFor="precoMinimo">
                                Mínimo
                                <input
                                    id="precoMinimo"
                                    type="number"
                                    min="0"
                                    step="10"
                                    value={precoMinimoDigitado}
                                    onChange={alterarPrecoMinimo}
                                    className="form-control"
                                />
                            </label>

                            <label htmlFor="precoMaximo">
                                Máximo
                                <input
                                    id="precoMaximo"
                                    type="number"
                                    min={filtros.precoMinimo}
                                    step="10"
                                    value={precoMaximoDigitado}
                                    onChange={alterarPrecoMaximo}
                                    onBlur={restaurarPrecoMaximoPadrao}
                                    className="form-control"
                                />

                            </label>
                        </div>
                    </div>
                </div>
            )}

            {erro && (
                <p className="form-error">{erro}</p>
            )}
        </form>
    )
}