export function formatarDataInput(data) {
    if (!data) return ''

    const valor = String(data).slice(0, 10)
    return valor
}

export function formatarDataExibicao(data) {
    if (!data) return ''

    const [ano, mes, dia] = String(data)
        .slice(0, 10)
        .split('-')

    if (!ano || !mes || !dia) return data

    return `${dia}-${mes}-${ano}`
}

export function criarDataLocal(data){
    if (!data) return null

    const [ano, mes, dia] = String(data)
        .slice(0, 10)
        .split('-')
        .map(Number)

    if (!ano || !mes || !dia || !dia) return null

    return new Date(ano, mes - 1, dia)
}

export function formatarDataApi(data) {
    if (!(data instanceof Date) || Number.isNaN(data.getTime())) {
        return ''
    }

    const ano = data.getFullYear()
    const mes = String(data.getMonth() + 1).padStart(2, '0')
    const dia = String(data.getDate()).padStart(2, '0')

    return `${ano}-${mes}-${dia}`
}

export function adicionarDias(data, quantidade) {
    const resultado = new Date(data)
    resultado.setDate(resultado.getDate() + quantidade)
    return resultado
}

export function ultimoDiaDoMes(data) {
    return new Date(data.getFullYear(), data.getMonth() + 1, 0)
}

export function primeiroDiaDoMes(data) {
    return new Date(data.getFullYear(), data.getMonth(), 1)
}

export function calcularQuantidadeNoites(checkIn, checkOut) {
    const inicio = criarDataLocal(checkIn)
    const fim = criarDataLocal(checkOut)

    if (!inicio || !fim || fim <= inicio) {
        return 0
    }

    const diferenca = fim.getTime() - inicio.getTime()
    return Math.round(diferenca / (1000 * 60 * 60 * 24))
}

export function mesmoDia(dataA, dataB) {
    return formatarDataApi(dataA) === formatarDataApi(dataB)
}