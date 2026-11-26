import {useCallback, useEffect, useState} from "react";
import {criarDataLocal, formatarDataApi} from "../utils/datas.js";
import {verificarDisponibilidade} from "../services/hospedagemService.js";


export function useDisponibilidade(id, inicio, fim) {
    const [periodos, setPeriodos] = useState([])
    const [carregando, setCarregando] = useState(false)
    const [erro, setErro] = useState('')
    const [versao, setVersao] = useState(0)

    useEffect(() => {
        const dataInicio = criarDataLocal(inicio)
        const dataFim = criarDataLocal(fim)

        if (!id || !dataInicio || !dataFim || dataFim <= dataInicio) {
            setPeriodos([])
            return undefined
        }

        const controller = new AbortController()

        async function carregar() {
            setCarregando(true)
            setErro('')

            try {
                const resposta = await verificarDisponibilidade(id,
                    { inicio: formatarDataApi(dataInicio), fim: formatarDataApi(dataFim)},
                    { signal: controller.signal})

                if (!controller.signal.aborted) {
                    const dados = resposta?.response ?? {}
                    setPeriodos(
                        dados.periodosIndisponiveis ?? dados.periodos ?? [])
                }
            } catch (error) {
                if (controller.signal.aborted || error?.tipo === "CANCELADO" || error?.name === "CanceledError" || error?.name === 'AbortError') {
                    return
                }

                setErro(error?.mensagem || error?.message || 'Não foi possível consultar a disponibilidade.')
            } finally {
                if (!controller.signal.aborted) {
                    setCarregando(false)
                }
            }
        }
        carregar()

        return () => controller.abort()
    }, [id, inicio, fim, versao])

    const recarregar = useCallback(() => {
        setVersao((atual) => atual + 1)
    }, [])

    return {
        periodos,
        carregando,
        erro,
        recarregar,
    }
}