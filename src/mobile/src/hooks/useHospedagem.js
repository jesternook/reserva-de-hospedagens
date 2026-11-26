import {useCallback, useEffect, useState} from "react";
import {buscarHospedagemPublica} from "../services/hospedagemService.js";

export function useHospedagem(id) {
    const [hospedagem, setHospedagem] = useState(null)
    const [origem, setOrigem] = useState(null)
    const [avisoOffline, setAvisoOffline] = useState(null)
    const [carregando, setCarregando] = useState(false)
    const [erro, setErro] = useState('')
    const [versao, setVersao] = useState(0)

    useEffect(() => {

        if (!id) {
            return undefined
        }

        const controller = new AbortController()

        async function carregar() {
            setCarregando(true)
            setErro('')

            try {
                const resposta = await buscarHospedagemPublica(id, {signal: controller.signal})

                if (!controller.signal.aborted) {
                    setHospedagem(resposta?.response)
                    setOrigem(resposta?.origem ?? "api")
                    setAvisoOffline(resposta?.avisoOffline ?? null)
                }
            } catch (error) {

                if (controller.signal.aborted || error?.tipo === "CANCELADO" || error?.name === "CanceledError" || error?.name === "AbortError") {
                    return
                }

                setErro(error?.mensagem || error?.message || 'Não foi possível carregar a hospedagem.')

            } finally {
                if (!controller.signal.aborted) {
                    setCarregando(false)
                }
            }
        }
         carregar()

        return () => controller.abort()
    }, [id, versao])

    const recarregar = useCallback(() => {
        setVersao((atual) => atual + 1)
    }, [])

    return {
        hospedagem,
        origem,
        avisoOffline,
        carregando,
        erro,
        recarregar,
    }
}