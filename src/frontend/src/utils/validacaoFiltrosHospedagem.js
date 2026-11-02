import {criarDataLocal} from "./datas.js";

export function validacaoFiltrosHospedagem(filtros) {
    

    const checkIn = criarDataLocal(filtros.checkIn)
    const checkOut = criarDataLocal(filtros.checkOut)
        const informouCheckIn = Boolean(filtros.checkIn)
        const informouCheckOut = Boolean(filtros.checkOut)
    const hospede = Number(filtros.capacidadeHospedes)
    const precoMinimo = Number(filtros.precoMinimo)
    const precoMaximo = Number(filtros.precoMaximo)

        if ((informouCheckIn && !checkIn) || (informouCheckOut && !checkOut)) {
        return {
            valido: false,
            erro: 'Informe as datas de check-in e check-out.'
        }
    }

    const hoje = new Date()
    hoje.setHours(0, 0, 0, 0)

        if (checkIn && checkIn < hoje) {
        return {
            valido: false,
            erro: 'O check-in não pode ser anterior à data atual.'
        }
    }

        if (checkIn && checkOut && checkOut <= checkIn) {
        return {
            valido: false,
            erro: 'O check-out deve ser posterior ao check-in.'
        }
    }

    if (precoMinimo < 0 || precoMaximo < 0) {
        return {
            valido: false,
            erro: 'Os preços não podem ser negativos.'
        }
    }

    if (precoMinimo > precoMaximo) {
        return {
            valido: false,
            erro: 'O preço mínimo não pode ser maior que o preço máximo.'
        }
    }

    if (!Number.isInteger(hospede) || hospede < 1) {
        return {
            valido: false,
            erro: 'Informe pelo menos um hóspede.'
        }
    }

    return {
        valido: true,
        erro: '',
    }
}