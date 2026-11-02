export function formatarMoeda(valor) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    }).format(Number(valor) || 0)
}

export function formatarAvaliacao(valor) {
    const nota = Number(valor)

    if (!nota) {
        return 'SSem avaliações'
    }

    return nota.toFixed(1).replace('.', ',')
}