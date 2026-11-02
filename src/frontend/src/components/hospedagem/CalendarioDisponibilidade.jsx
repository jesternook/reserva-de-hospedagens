import { useMemo, useState } from "react"
import {
    adicionarDias,
    calcularQuantidadeNoites,
    criarDataLocal,
    formatarDataApi,
} from "../../utils/datas"
import { useDisponibilidade } from "../../hooks/useDisponibilidade"
import DatePicker from "react-datepicker"

const MESES_LIMITE = 6

function obterHoje() {
    const hoje = new Date()
    hoje.setHours(0, 0, 0, 0)
    return hoje
}

function obterLimiteData() {
    const limite = obterHoje()
    limite.setMonth(limite.getMonth() + MESES_LIMITE)
    return limite
}

function expandirPeriodo(periodo) {
    const dias = []
    let atual = criarDataLocal(periodo.dataInicio)
    const fim = criarDataLocal(periodo.dataFim)

    while(atual && fim && atual < fim) {
        dias.push(formatarDataApi(atual))
        atual = adicionarDias(atual, 1)
    }
    return dias
}

function intervaloIndisponivel(inicio, fim, datasIndisponiveis) {
    if (!inicio || !fim) {
        return false
    }

    let atual = new Date(inicio)

    while(atual < fim) {
        if (datasIndisponiveis.has(formatarDataApi(atual))){
            return true
        }

        atual = adicionarDias(atual, 1)
    }
    return false
}



export default function CalendarioDisponibilidade({
    hospedagemId,
    periodoInicial = {},
    capacidadeMaxima,
    precoPorNoite = 0,
}) {
    const hoje = useMemo(() => obterHoje(), [])
    const limiteData = useMemo(() => obterLimiteData(), [])

    const inicioConsulta = formatarDataApi(hoje)
    const fimConsulta = formatarDataApi(limiteData)

    const [datasSelecionadas, setDatasSelecionadas] = useState(() => [
        criarDataLocal(periodoInicial.checkIn),
        criarDataLocal(periodoInicial.checkOut)
    ])

    const [hospedes, setHospedes] = useState(
        periodoInicial.capacidadeHospedes || '1'
    )

    const [erroPeriodo, setErroPeriodo] = useState('')

    const {
        periodos,
        carregando,
        erro,
    } = useDisponibilidade(
        hospedagemId,
        inicioConsulta,
        fimConsulta
    )

    const datasIndisponiveis = useMemo(() => new Set(
        periodos.flatMap(expandirPeriodo)
    ), [periodos])

    const datasIndisponiveisDate = useMemo(() => 
        [...datasIndisponiveis].map(criarDataLocal).filter(Boolean),
        [datasIndisponiveis])

    const [checkIn, checkOut] = datasSelecionadas
    const quantidadeNoites = calcularQuantidadeNoites(
        checkIn ? formatarDataApi(checkIn) : '',
        checkOut ? formatarDataApi(checkOut) : '',
    )
    const precoTotal = quantidadeNoites * Number(precoPorNoite)
    const formatarMoeda = (valor) =>
        valor.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL',
        })

    function alterarPeriodo([inicio, fim]) {
        if (inicio && fim && intervaloIndisponivel(inicio, fim, datasIndisponiveis)) {
            setErroPeriodo('O período selecionado contém dias indisponíveis.')
            setDatasSelecionadas([inicio, null])
            return
        }

        setErroPeriodo('')
        setDatasSelecionadas([inicio, fim])
    }

    const erroExibido = erroPeriodo || erro

    return (
        <section
            className="disponibilidade"
            aria-labelledby="disponibilidade-titulo"
        >
            <div className="preco-reserva">
                <span className="form-label">Preço total</span>
                <strong>
                    {quantidadeNoites > 0
                        ? formatarMoeda(precoTotal)
                        : 'Selecione as datas'}
                </strong>
                <span className="form-hint">
                    {formatarMoeda(Number(precoPorNoite))} por noite
                </span>
            </div>

            <DatePicker
                selected={checkIn}
                startDate={checkIn}
                endDate={checkOut}
                onChange={alterarPeriodo}
                selectsRange
                minDate={hoje}
                maxDate={limiteData}
                excludeDates={datasIndisponiveisDate}
                filterDate={(data) => !datasIndisponiveis.has(formatarDataApi(data))}
                dateFormat="dd/MM/yyyy"
                placeholderText="Selecione o período"
                isClearable
                monthsShown={2}
                shouldCloseOnSelect={false}
                fixedHeight
                calendarClassName="calendario-hospedagem"
                popperClassName="calendario-popper"
                className="form-control input-periodo"
                aria-label="Período da hospedagem"
            />

            <div className="form-group reserva-hospedes">
                <label
                    htmlFor="detalheHospedes"
                    className="form-label"
                >
                    Hóspedes
                </label>

                <input
                    id="detalheHospedes"
                    type="number"
                    min="1"
                    max={capacidadeMaxima}
                    value={hospedes}
                    onChange={(evento) =>
                        setHospedes(evento.target.value)}
                    className="form-control"
                />
            </div>

            {carregando && (
                <p className="form-hint" aria-live="polite">Consultando disponibilidade...</p>
            )}

            {erroExibido && (
                <p className="form-error" role="alert">{erroExibido}</p>
            )}

            {!carregando && !erroExibido && checkIn && checkOut && (
                <p className="form-hint disponibilidade-ok" role="status">
                    Período disponível.
                </p>
            )}
        </section>
    )
}