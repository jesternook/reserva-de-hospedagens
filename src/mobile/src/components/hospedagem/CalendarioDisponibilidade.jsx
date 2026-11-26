import { THEME } from "../../constants/theme";
import {
    adicionarDias, calcularQuantidadeNoites,
    criarDataLocal,
    formatarDataApi, formatarDataExibicao,
} from "../../utils/datas";
import {useEffect, useMemo, useRef, useState} from "react";
import {useDisponibilidade} from "../../hooks/useDisponibilidade";
import {Pressable, View, StyleSheet} from "react-native";
import {
    ActivityIndicator,
    Divider,
    HelperText,
    IconButton,
    Surface,
    Text,
} from "react-native-paper";
import { DatePickerModal } from "react-native-paper-dates";


const MESES_LIMITE = 6

function obterHoje() {
    const agora = new Date()
    const hojeLocal = new Date(agora.getFullYear(), agora.getMonth(), agora.getDate())
    const hojeUTC = new Date(agora.getUTCFullYear(), agora.getUTCMonth(), agora.getUTCDate())
    return hojeUTC > hojeLocal ? hojeUTC : hojeLocal
}

function obterLimiteMaximo(hoje) {
    return new Date(hoje.getFullYear(), hoje.getMonth() + MESES_LIMITE, hoje.getDate())
}

function expandirPeriodoOcupado(periodo) {
    const chaves = []
    let atual = criarDataLocal(periodo?.dataInicio)
    const fim = criarDataLocal(periodo?.dataFim)

    if (!atual || !fim) return chaves

    while (atual < fim) {
        chaves.push(formatarDataApi(atual))
        atual = adicionarDias(atual, 1)
    }
    return chaves
}

function intervaloCruzadoOcupacao(inicio, fim, datasOcupadasSet) {
    if (!inicio || !fim) return false

    let atual = criarDataLocal(formatarDataApi(inicio))
    const dataFim = criarDataLocal(formatarDataApi(fim))

    while (atual && dataFim && atual < dataFim) {
        if (datasOcupadasSet.has(formatarDataApi(atual))) {
            return true
        }
        atual = adicionarDias(atual, 1)
    }
    return false
}


function formatarMoeda(valor) {
    return Number(valor || 0).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    })
}

export default function CalendarioDisponibilidade({
    hospedagemId,
    periodoInicial = {},
    capacidadeMaxima = 1,
    precoPorNoite = 0,
}) {

    const hoje = useMemo(() => obterHoje(), [])
    const limiteMaximo = useMemo(() => obterLimiteMaximo(hoje), [hoje])

    const inicioConsulta = formatarDataApi(hoje)
    const fimConsulta = formatarDataApi(limiteMaximo)

    const [checkIn, setCheckIn] = useState(() =>
        criarDataLocal(periodoInicial?.checkIn)
    )
    const [checkOut, setCheckOut] = useState(() =>
        criarDataLocal(periodoInicial?.checkOut)
    )
    const [hospedes, setHospedes] = useState(() => {
        const inicial = Number(periodoInicial?.capacidadeHospedes) || 1
        const max = Math.max(1, Number(capacidadeMaxima) || 1)
        return Math.min(max, Math.max(1, inicial))
    })
    const [erroPeriodo, setErroPeriodo] = useState('')
    const [pickerAberto, setPickerAberto] = useState(false)

    const { periodos = [], carregando, erro } = useDisponibilidade(
        hospedagemId,
        inicioConsulta,
        fimConsulta
    )

    useEffect(() => {
        const max = Math.max(1, Number(capacidadeMaxima) || 1)
        setHospedes((atual) => Math.min(max, Math.max(1, atual)))
    }, [capacidadeMaxima]);

    useEffect(() => {
        if (periodoInicial?.checkIn) {
            const dataIn = criarDataLocal(periodoInicial.checkIn)
            if (dataIn) {
                setCheckIn(dataIn)
            }
        }

        if (periodoInicial?.checkOut) {
            const dataOut = criarDataLocal(periodoInicial.checkOut)
            if (dataOut) {
                setCheckOut(dataOut)
            }
        }

        if (periodoInicial?.capacidadeHospedes) {
            const max = Math.max(1, Number(capacidadeMaxima) || 1)
            const qtd = Number(periodoInicial.capacidadeHospedes) || 1
            setHospedes(Math.min(max, Math.max(1, qtd)))
        }
    }, [
        periodoInicial?.checkIn,
        periodoInicial?.checkOut,
        periodoInicial?.capacidadeHospedes,
        capacidadeMaxima
    ])

    const datasOcupadasSet = useMemo(() => {
        const lista = Array.isArray(periodos)
            ? periodos.flatMap(expandirPeriodoOcupado)
            : []
        return new Set(lista)
    }, [periodos])

    const datasOcupadasDate = useMemo(
        () => [...datasOcupadasSet].map(criarDataLocal).filter(Boolean),
        [datasOcupadasSet]
    )

    function aoConfirmarPeriodo({ startDate, endDate }) {
        setPickerAberto(false)

        const inicio = startDate ? criarDataLocal(formatarDataApi(startDate)) : null
        const fim = endDate ? criarDataLocal(formatarDataApi(endDate)) : null

        if (inicio && fim && intervaloCruzadoOcupacao(inicio, fim, datasOcupadasSet)) {
            setErroPeriodo("O período selecionado contém dias indisponíveis.")
            setCheckIn(inicio)
            setCheckOut(null)
            return
        }
        setErroPeriodo('')
        setCheckIn(inicio)
        setCheckOut(fim)
    }

    function limparDatas() {
        setCheckIn(null)
        setCheckOut(null)
        setErroPeriodo('')
    }


    const checkInApi = checkIn ? formatarDataApi(checkIn) : ""
    const checkOutApi = checkOut ? formatarDataApi(checkOut) : ""
    const quantidadeNoites = calcularQuantidadeNoites(checkInApi, checkOutApi)
    const precoTotal = quantidadeNoites * Number(precoPorNoite || 0)
    const erroExibido = erroPeriodo || erro
    const maxHospedes = Math.max(1, Number(capacidadeMaxima) || 1)

    return (
        <Surface mode="outlined" style={styles.container} elevation={0}>
            <View style={styles.cabecalhoPreco}>
                <View>
                    <Text variant="labelSmall" style={styles.rotuloSecao}>Preço total</Text>
                    <Text style={styles.valorTotal}>
                        {quantidadeNoites > 0
                            ? formatarMoeda(precoTotal)
                            : "Selecione as datas"}
                    </Text>
                </View>
                <Text variant="bodyMedium" style={styles.diariaTexto}>
                    {formatarMoeda(precoPorNoite)} / noite
                </Text>
            </View>

            <Divider />

            <View style={styles.resumoDatas}>
                <Pressable
                    style={styles.caixaData}
                    onPress={() => setPickerAberto(true)}
                >
                    <Text variant="labelSmall" style={styles.legendaData}>Check-in</Text>
                    <Text variant="bodyMedium" style={styles.valorData}>
                        {checkIn ? formatarDataExibicao(checkInApi) : "Selecionar"}
                    </Text>
                </Pressable>

                <Pressable
                    style={styles.caixaData}
                    onPress={() => setPickerAberto(true)}
                >
                    <Text variant="labelSmall" style={styles.legendaData}>Check-out</Text>
                    <Text variant="bodyMedium" style={styles.valorData}>
                        {checkOut ? formatarDataExibicao(checkOutApi) : "Selecionar"}
                    </Text>
                </Pressable>

                {(checkIn || checkOut) && (
                    <IconButton
                        icon="close-circle-outline"
                        size={22}
                        iconColor={THEME.colors.textMuted}
                        style={styles.botaoIconeCompacto}
                        onPress={limparDatas}
                    />
                )}
            </View>

            <DatePickerModal
                locale="pt"
                mode="range"
                visible={pickerAberto}
                startDate={checkIn ?? undefined}
                endDate={checkOut ?? undefined}
                onConfirm={aoConfirmarPeriodo}
                validRange={{ startDate: hoje, endDate: limiteMaximo, disabledDates: datasOcupadasDate}}
                label="Selecione o período"
                startLabel="Check-in"
                endLabel="Check-out"
                saveLabel="Confirmar"
                onDismiss={() => setPickerAberto(false)}
            />

            <Divider />

            <View style={styles.linhaHospedes}>
                <Text variant="labelSmall" style={styles.rotuloSecao}>
                    Hóspedes (máx. {capacidadeMaxima})
                </Text>
                <View style={styles.controlesHospedes}>
                    <IconButton
                        icon="minus-circle-outline"
                        size={24}
                        iconColor={THEME.colors.primary}
                        style={styles.botaoIconeCompacto}
                        disabled={hospedes <= 1}
                        onPress={() => setHospedes((h) => Math.max(1, h - 1))}
                    />

                    <Text variant="titleMedium" style={styles.qtdHospedes}>{hospedes}</Text>

                    <IconButton
                        icon="plus-circle-outline"
                        size={24}
                        iconColor={THEME.colors.primary}
                        style={styles.botaoIconeCompacto}
                        disabled={hospedes >= maxHospedes}
                        onPress={() => setHospedes((h) => Math.min(maxHospedes, h + 1))}
                    />
                </View>
            </View>

            {carregando && (
                <View style={styles.linhaStatus}>
                    <ActivityIndicator style="small" color={THEME.colors.primary} />
                    <Text variant="labelSmall" style={styles.textoStatus}>Consultado disponibilidade...</Text>
                </View>
            )}

            {!carregando && erroExibido ? (
                <HelperText type="error" visible padding="none">{erroExibido}</HelperText>
            ) : null}

            {!carregando && !erroExibido && quantidadeNoites > 0 && (
                <Text variant="labelSmall" style={styles.textoResumo}>
                    {quantidadeNoites} {quantidadeNoites === 1 ? "noite" : "noites"} • {" "}
                    {hospedes} {hospedes === 1 ? "hóspede" : "hóspedes"} • Período disponível
                </Text>
            )}
        </Surface>
    )
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: THEME.colors.surface,
        borderRadius: THEME.borderRadius.lg,
        borderColor: THEME.colors.border,
        padding: THEME.spacing.md,
        gap: THEME.spacing.md,
    },
    cabecalhoPreco: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-end",
    },
    rotuloSecao: {
        color: THEME.colors.textMuted,
    },
    valorTotal: {
        ...THEME.typography.price,
        fontSize: 20,
        color: THEME.colors.textMain,
        marginTop: 2,
    },
    diariaTexto: {
        color: THEME.colors.textMuted,
    },
    resumoDatas: {
        flexDirection: "row",
        alignItems: "center",
        gap: THEME.spacing.sm,
    },
    caixaData: {
        flex: 1,
        backgroundColor: THEME.colors.background,
        borderWidth: 1,
        borderColor: THEME.colors.border,
        borderRadius: THEME.borderRadius.md,
        paddingVertical: THEME.spacing.xs,
        paddingHorizontal: THEME.spacing.sm,
    },
    legendaData: {
        color: THEME.colors.textMuted,
    },
    valorData: {
        fontWeight: "600",
        color: THEME.colors.textMain,
        marginTop: 2,
    },
    botaoIconeCompacto: {
        margin: 0,
    },
    linhaHospedes: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    controlesHospedes: {
        flexDirection: "row",
        alignItems: "center",
        gap: THEME.spacing.xs,
    },
    qtdHospedes: {
        ...THEME.typography.subtitle,
        color: THEME.colors.textMain,
        minWidth: 24,
        textAlign: "center",
    },
    linhaStatus: {
        flexDirection: "row",
        alignItems: "center",
        gap: THEME.spacing.xs,
    },
    textoStatus: {
        color: THEME.colors.textMuted,
    },
    textoResumo: {
        color: THEME.colors.success,
        fontWeight: "600",
    }
})