import {useCallback, useEffect, useMemo, useState} from "react";
import {listarHospedagens} from "../services/hospedagemService.js";
import {buscaStorage} from "../services/buscaStorage";

const DADOS_INICIAIS = {
    hospedagens: [],
    totalRegistros: 0,
    pagina: 1,
    tamanhoPagina: 10,
    origem: null,
    avisoOffline: null,
}

export function useBuscaHospedagens(filtros = {}) {
    const [dados, setDados] = useState(DADOS_INICIAIS)
    const [paginaAtual, setPaginaAtual] = useState(filtros.pagina ?? 1)
    const [carregando, setCarregando] = useState(false)
    const [carregandoMais, setCarregandoMais] = useState(false)
    const [erro, setErro] = useState('')
    const [versao, setVersao] = useState(0)

    const { pagina: _paginaIgnorada, ...filtrosSemPagina } = filtros
    const chaveFiltros = JSON.stringify(filtros)

    useEffect(() => {
        setPaginaAtual(filtros.pagina ?? 1)
    }, [chaveFiltros, filtros.pagina]);

    const parametros = useMemo(
        () => ({
            ...filtrosSemPagina,
            pagina: paginaAtual,
            tamanhoPagina: filtros.tamanhoPagina ?? 10,
        }),
        [chaveFiltros, paginaAtual, filtros.tamanhoPagina]
    )

    useEffect(() => {
        const controller = new AbortController()
        const ehPrimeiraPagina = parametros.pagina === 1

        async function carregarDados() {
            if (ehPrimeiraPagina) {
                setCarregando(true)
            } else {
                setCarregandoMais(true)
            }
            setErro('')

            try {
                const resposta = await listarHospedagens(parametros, {signal: controller.signal})
                const payload = resposta?.response ?? {}
                const novas = Array.isArray(payload.hospedagens) ? payload.hospedagens : []

                setDados((anterior) => {
                    const listaFinal = ehPrimeiraPagina ? novas : [
                        ...anterior.hospedagens,
                        ...novas.filter((item) =>
                            !anterior.hospedagens.some((atual) => atual.id === item.id))
                    ]
                    return {
                        hospedagens: listaFinal,
                        totalRegistros: Number(payload.totalRegistros ?? listaFinal.length),
                        pagina: Number(payload.pagina ?? parametros.pagina),
                        tamanhoPagina: Number(payload.tamanhoPagina ?? parametros.tamanhoPagina),
                        origem: resposta?.origem ?? "api",
                        avisoOffline: resposta?.avisoOffline ?? null,
                    }
                })

                if (ehPrimeiraPagina && resposta?.origem === "api") {
                    await buscaStorage.salvarUltimosFiltros(filtrosSemPagina)
                    if (filtrosSemPagina.cidade) {
                        await buscaStorage.registrarBuscaRecente(filtrosSemPagina.cidade)
                    }
                }

            } catch (error) {
                if (controller.signal.aborted || error?.tipo === "CANCELADO" || error?.name === "CanceledError" || error?.name === "AbortError") {
                    return
                }

                if (ehPrimeiraPagina) {
                    const cacheFallBack = await buscaStorage.lerCacheListagem()
                    const itensCache = Array.isArray(cacheFallBack?.hospedagens)
                        ? cacheFallBack.hospedagens
                        : []

                    if (itensCache.length > 0 && !controller.signal.aborted) {
                        setDados({
                            hospedagens: itensCache,
                            totalRegistros: Number(cacheFallBack.totalRegistros ?? itensCache.length),
                            pagina: 1,
                            tamanhoPagina: Number(cacheFallBack.tamanhoPagina ?? parametros.tamanhoPagina),
                            origem: "cache",
                            avisoOffline: "Sem conexão no momento."
                        })
                        return
                    }
                    setDados({
                        ...DADOS_INICIAIS,
                        pagina: parametros.pagina,
                        tamanhoPagina: parametros.tamanhoPagina
                    })
                }

                setErro(error?.mensagem || error?.message || 'Não foi possível carregar as hospedagens.')
            } finally {
                if (!controller.signal.aborted) {
                    setCarregando(false)
                    setCarregandoMais(false)
                }
            }
        }

        carregarDados()

        return () => {
            controller.abort()
        }
    }, [parametros, versao])

    const temMais = dados.hospedagens.length < dados.totalRegistros &&
        dados.pagina * dados.tamanhoPagina < dados.totalRegistros

    const carregarMais = useCallback(() => {
        if (!carregando && !carregandoMais && temMais) {
            setPaginaAtual((atual) => atual + 1)
        }
    }, [carregando, carregandoMais, temMais])

    const recarregar = useCallback(() => {
        setPaginaAtual(1)
        setVersao((atual) => atual + 1)
    }, [])

    return {
        hospedagens: dados.hospedagens,
        totalRegistros: dados.totalRegistros,
        pagina: dados.pagina,
        tamanhoPagina: dados.tamanhoPagina,
        origem: dados.origem,
        avisoOffline: dados.avisoOffline,
        temMais,
        carregando,
        carregandoMais,
        erro,
        carregarMais,
        recarregar,
    }
}
