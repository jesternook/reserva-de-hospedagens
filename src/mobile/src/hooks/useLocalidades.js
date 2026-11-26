import {useCallback, useEffect, useMemo, useState} from "react";
import {buscaStorage} from "../services/buscaStorage";
import {listarMunicipios} from "../services/hospedagemService";
import {obterLocalizacaoAtual} from "../services/localizacaoService";

function normalizarTexto(texto = "") {
    return texto
        .trim()
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
}

export function useLocalidades(termo = "") {
    const [municipios, setMunicipios] = useState([])
    const [buscasRecentes, setBuscasRecentes] = useState([])
    const [carregando, setCarregando] = useState(true)
    const [buscandoGps, setBuscandoGps] = useState(false)
    const [erro, setErro] = useState('')

    const carregarRecentes = useCallback(async () => {
        const recentes = await buscaStorage.lerBuscasRecentes()
        setBuscasRecentes(recentes)
    }, [])

    useEffect(() => {
        carregarRecentes()
    }, [carregarRecentes])

    useEffect(() => {
        const controller = new AbortController()

        async function carregarMunicipios() {
            try {
                const dados = await listarMunicipios({ signal: controller.signal })
                if (!controller.signal.aborted) {
                    setMunicipios(dados)
                }
            } catch (error) {
                if (error?.name === "AbortError") return
                setErro(error?.message || "Não foi possível carregar as localidades.")
            } finally {
                if (!controller.signal.aborted) {
                    setCarregando(false)
                }
            }
        }
        carregarMunicipios()

        return () => controller.abort()
    }, [])

    const sugestoes = useMemo(() => {
        const busca = normalizarTexto(termo)

        if (!busca) return []

        return municipios
            .filter((municipio) => normalizarTexto(municipio.cidade).includes(busca))
            .slice(0, 8)
    }, [municipios, termo])

    const obterLocalizacaoGps = useCallback(async () => {
        setBuscandoGps(true)
        setErro('')

        try {
            const local = await obterLocalizacaoAtual()
            if (local.cidade) {
                await buscaStorage.registrarBuscaRecente(local.cidade)
                await carregarRecentes()
            }
            return local
        } catch (error) {
            setErro(error?.mensagem || error?.message || "Não foi possível obter sua localização.")
            return null
        } finally {
            setBuscandoGps(false)
        }
    }, [carregarRecentes])

    return {
        sugestoes,
        buscasRecentes,
        carregando,
        buscandoGps,
        erro,
        obterLocalizacaoGps,
        recarregarRecentes: carregarRecentes,
    }
}