import { useEffect, useState } from "react";
import NetInfo from '@react-native-community/netinfo'

//realiza monitoramento de conectividade do dispositivo
//retorna o estado da conexao e tipo de conexao

export function useConexao() {
    const [estadoRede, setEstadoRede] = useState({
        estaOnline: true,
        tipoConexao: 'unknown',
    })

    useEffect(() => {

        function atualizarEstado(state) {
            const online = state.isConnected !== false && state.isInternetReachable !== false

            setEstadoRede({
                estaOnline: online,
                tipoConexao: state.type || 'unknown',
                detalheInternet: state.isInternetReachable,
            })
        }

        NetInfo.fetch().then(atualizarEstado)

        const cancelarInscricao = NetInfo.addEventListener(atualizarEstado)

        return () => {
            cancelarInscricao()
        }
    }, [])
    return estadoRede
}