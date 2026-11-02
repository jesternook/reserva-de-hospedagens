import {useEffect, useState} from "react";
import {criarDataLocal, formatarDataApi} from "../utils/datas.js";
import {verificarDisponibilidade} from "../services/hospedagemService.js";
import axios from "axios";

export function useDisponibilidade(id, inicio, fim) {
    const [periodos, setPeriodos] = useState([])
    const [carregando, setCarregando] = useState(false)
    const [erro, setErro] = useState('')

    useEffect(() => {
        const dataInicio = criarDataLocal(inicio)
        const dataFim = criarDataLocal(fim)

        if (!id || !dataInicio || !dataFim || dataFim <= dataInicio) {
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
                    setPeriodos(
                        resposta?.periodosIndisponiveis ?? resposta?.periodos ?? [])
                }
            } catch (error) {
                if (controller.signal.aborted || axios.isCancel(error) || error.name === 'AbortError') {
                    return
                }

                setErro(error.message || 'Não foi possível consultar a disponibilidade.')
            } finally {
                if (!controller.signal.aborted) {
                    setCarregando(false)
                }
            }
        }
        carregar()

        return () => controller.abort()
    }, [id, inicio, fim])

    return {
        periodos,
        carregando,
        erro,
    }
}