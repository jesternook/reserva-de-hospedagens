import {useEffect, useState} from "react";
import {buscarHospedagemPublica} from "../services/hospedagemService.js";
import axios from "axios";

export function useHospedagem(id) {
    const [hospedagem, setHospedagem] = useState(null)
    const [carregando, setCarregando] = useState(null)
    const [erro, setErro] = useState('')

    useEffect(() => {
        const controller = new AbortController()

        async function carregar() {
            setCarregando(true)
            setErro('')

            try {
                const resposta = await buscarHospedagemPublica(id, {signal: controller.signal})

                if (!controller.signal.aborted) {
                    setHospedagem(resposta)
                }
            } catch (error) {
                if (controller.signal.aborted || axios.isCancel(error) || error.name === 'AbortError') {
                    return
                }

                setErro(error.message || 'Não foi possível carregar a hospedagem.')

            } finally {
                if (!controller.signal.aborted) {
                    setCarregando(false)
                }
            }
        }
        if (id) {
            carregar()
        }

        return () => controller.abort()
    }, [id])

    return {
        hospedagem,
        carregando,
        erro
    }
}