import { useEffect, useMemo, useState} from "react";
import {listarHospedagens} from "../services/hospedagemService.js";
import axios from "axios";

const DADOS_INICIAIS = {
    hospedagens: [],
    totalRegistros: 0,
    pagina: 1,
    tamanhoPagina: 10,
}

export function useBuscaHospedagens(filtros = {}) {
    const [dados, setDados] = useState(DADOS_INICIAIS)
    const [carregando, setCarregando] = useState(false)
    const [erro, setErro] = useState('')
    const [versao, setVersao] = useState(0)

    const chaveFiltros = JSON.stringify(filtros)

    const parametros = useMemo(
        () => ({
            ...filtros,
            pagina: filtros.pagina ?? 1,
            tamanhoPagina: filtros.tamanhoPagina ?? 10,
        }),
        [chaveFiltros]
    )

    useEffect(() => {
        const controller = new AbortController()

        async function carregarDados() {
            setCarregando(true),
                setErro('')

            try {
                const resposta = await listarHospedagens(parametros, {signal: controller.signal})

                setDados({
                    hospedagens: resposta?.hospedagens ?? [],
                    totalRegistros: Number(resposta?.totalRegistros ?? 0),
                    pagina: Number(resposta?.pagina ?? parametros.pagina),
                    tamanhoPagina: Number(resposta?.tamanhoPagina ?? parametros.tamanhoPagina),
                })
            } catch (error) {
                if (axios.isCancel(error) || error.name === 'CanceledError') {
                    return
                }

                setDados({
                    ...DADOS_INICIAIS,
                    pagina: parametros.pagina,
                })

                setErro(error.message || 'Não foi possível carregar as hospedagens.')
            } finally {
                if (!controller.signal.aborted) {
                    setCarregando(false)
                }
            }
        }

        carregarDados()

        return () => {
            controller.abort()
        }
    }, [parametros, versao])

    function recarregar() {
        setVersao(
            (atual) => atual + 1
        )
    }

    return {
        hospedagens: dados.hospedagens,
        totalRegistros: dados.totalRegistros,
        pagina: dados.pagina,
        tamanhoPagina: dados.tamanhoPagina,
        carregando,
        erro,
        recarregar,
    }
}
