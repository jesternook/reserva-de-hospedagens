import {useEffect, useMemo, useState} from "react";
import {listarMunicipios} from "../services/hospedagemService.js";

export function useLocalidades(termo) {
    const [municipios, setMunicipios] = useState([])
    const [carregando, setCarregando] = useState(true)
    const [erro, setErro] = useState('')

    useEffect(() => {
        const controller = new AbortController()

        async function carregar() {
            try {
                const dados = await listarMunicipios({
                    signal: controller.signal
                })

                if (!controller.signal.aborted) {
                    setMunicipios(dados)
                }
            } catch (error) {
                if (error.name === 'AbortError') {
                    return
                }

                setErro(error.message || 'Não foi possível carregar as localidades.')
            } finally {
                if (!controller.signal.aborted) {
                    setCarregando(false)
                }
            }
        }
        carregar()

        return () => controller.abort()
    }, [])

    const sugestoes = useMemo(() => {
        const busca = termo.trim().toLowerCase()

        if (!busca) {
            return []
        }

        return municipios
            .filter((municipio) =>
                municipio.cidade.toLowerCase().includes(busca))
            .slice(0,8)
    }, [municipios, termo])

    return {
        sugestoes,
        carregando,
        erro
    }
}