import { THEME } from "../../constants/theme";
import {useEffect, useRef, useState} from "react";
import {Animated, Modal, PanResponder, Platform, Pressable, View, StyleSheet} from "react-native";
import {
    Button,
    HelperText,
    IconButton,
    Surface,
    Text,
} from "react-native-paper";
import {criarDataLocal, formatarDataApi, formatarDataExibicao} from "../../utils/datas";
import {validacaoFiltrosHospedagem} from "../../utils/validacaoFiltrosHospedagem";
import {Ionicons} from "@expo/vector-icons";
import { DatePickerModal } from "react-native-paper-dates";


const PRECO_MIN = 50
const PRECO_MAX = 2000
const PASSO_PRECO = 50
const LIMITE_MESES_BUSCA = 12

export default function FiltrosBottomSheet ({
    visivel,
    filtrosAtuais = {},
    onFechar,
    onAplicar,
}) {
    const [checkIn, setCheckIn] = useState('')
    const [checkOut, setCheckOut] = useState('')
    const [pickerAberto, setPickerAberto] = useState(false)
    const [hospedes, setHospedes] = useState(1)
    const [precoMaximo, setPrecoMaximo] = useState(null)
    const [erroValidacao, setErroValidacao] = useState('')

    const translateY = useRef(new Animated.Value(0)).current
    const larguraBarraRef = useRef(1)

    const hoje = new Date()
    hoje.setHours(0, 0, 0, 0)

    const limiteDataBusca = new Date()
    limiteDataBusca.setMonth(limiteDataBusca.getMonth() + LIMITE_MESES_BUSCA)

    const dataCheckIn = criarDataLocal(checkIn)
    const dataCheckOut = criarDataLocal(checkOut)

    useEffect(() => {
        if (visivel) {
            translateY.setValue(0)
            setCheckIn(filtrosAtuais.checkIn ?? "")
            setCheckOut(filtrosAtuais.checkOut ?? "")
            setPickerAberto(false)
            setHospedes(Number(filtrosAtuais.capacidadeHospedes) || 1)
            setPrecoMaximo(filtrosAtuais.precoMaximo ? Number(filtrosAtuais.precoMaximo) : null)
            setErroValidacao('')
        }
    }, [visivel, filtrosAtuais, translateY]);

    const panFechar = useRef(
        PanResponder.create({
            onMoveShouldSetPanResponder: (_, gesture) => gesture.dy > 8,
            onPanResponderMove: (_, gesture) => {
                if (gesture.dy > 0) {
                    translateY.setValue(gesture.dy)
                }
            },
            onPanResponderRelease: (_, gesture) => {
                if (gesture.dy > 80 || gesture.vy > 0.6) {
                    Animated.timing(translateY, {
                        toValue: 500,
                        duration: 180, useNativeDriver: true
                    }).start(onFechar)
                } else {
                    Animated.spring(translateY, {
                        toValue: 0,
                        useNativeDriver: true
                    }).start()
                }
            }
        })
    ).current

    function atualizarPrecoPorPosicao(posX) {
        const largura = larguraBarraRef.current || 1
        const proporcao = Math.max(0, Math.min(1, posX / largura))
        const bruto = PRECO_MIN + proporcao * (PRECO_MAX - PRECO_MIN)
        const arredondado = Math.round(bruto / PASSO_PRECO) * PASSO_PRECO
        setPrecoMaximo(arredondado >= PRECO_MAX ? null : arredondado)
    }

    const panSlider = useRef(
        PanResponder.create({
            onStartShouldSetPanResponder: () => true,
            onMoveShouldSetPanResponder: () => true,
            onPanResponderGrant: (evt) => atualizarPrecoPorPosicao(evt.nativeEvent.locationX),
            onPanResponderMove: (evt) => atualizarPrecoPorPosicao(evt.nativeEvent.locationX)
        })
    ).current

    function aoConfirmarPeriodo({ startDate, endDate }) {
        setPickerAberto(false)
        setErroValidacao("")
        setCheckIn(startDate ? formatarDataApi(startDate) : "")
        setCheckOut(endDate ? formatarDataApi(endDate) : "")
    }


    function limparTudo() {
        setCheckIn('')
        setCheckOut('')
        setPickerAberto(false)
        setHospedes(1)
        setPrecoMaximo(null)
        setErroValidacao('')
    }

    function confirmar() {
        const filtrosParaAplicar = {
            checkIn,
            checkOut,
            capacidadeHospedes: hospedes > 1 ? hospedes : "",
            precoMaximo: precoMaximo ?? ""
        }

        const validacao = validacaoFiltrosHospedagem(filtrosParaAplicar)

        if (!validacao.valido) {
            setErroValidacao(validacao.erro)
            return
        }

        setErroValidacao('')
        onAplicar(filtrosParaAplicar)
        onFechar()
    }

    const percentualSlider = precoMaximo
        ? ((precoMaximo - PRECO_MIN)/ (PRECO_MAX - PRECO_MIN)) * 100
        : 100



    return (
        <Modal
            visible={visivel}
            transparent
            animationType="fade"
            onRequestClose={onFechar}
        >
            <View style={styles.backdrop}>
                <Pressable style={StyleSheet.absoluteFill} onPress={onFechar} />
                <Animated.View
                    style={[styles.sheet, { transform : [{ translateY }] }]}>
                    <View {...panFechar.panHandlers} style={styles.alcaArea}>
                        <View style={styles.alca} />
                    </View>

                    <Text variant="titleLarge" style={styles.titulo}>Filtros</Text>

                    <Text variant="titleMedium" style={styles.secao}>Datas</Text>
                    <View style={styles.linhaDatas}>
                        <Pressable
                            style={[
                                styles.botaoData,
                                pickerAberto && styles.botaoDataAtivo
                            ]}
                            onPress={() => setPickerAberto(true)}
                        >
                            <Ionicons name="calendar-outline" size={16} color={THEME.colors.textMuted}/>
                            <Text
                                variant="bodyMedium"
                                style={
                                    checkIn ? styles.textoDataSelecionada : styles.placeholderData
                                }
                            >
                                {checkIn ? formatarDataExibicao(checkIn) : "Check-in"}
                            </Text>
                        </Pressable>

                        <Pressable
                            style={[
                                styles.botaoData,
                                pickerAberto && styles.botaoDataAtivo
                            ]}
                            onPress={() => setPickerAberto(true)}
                        >
                            <Ionicons name="calendar-outline" size={16} color={THEME.colors.textMuted}/>
                            <Text
                                variant="bodyMedium"
                                style={
                                    checkOut ? styles.textoDataSelecionada : styles.placeholderData
                                }
                            >
                                {checkOut ? formatarDataExibicao(checkOut) : "Check-out"}
                            </Text>
                        </Pressable>
                    </View>

                    <DatePickerModal
                        locale="pt"
                        mode="range"
                        startDate={dataCheckIn ?? undefined}
                        endDate={dataCheckOut ?? undefined}
                        onConfirm={aoConfirmarPeriodo}
                        validRange={{ startDate: hoje, endDate: limiteDataBusca }}
                        label="Selecione o período"
                        startLabel="Check-in"
                        endLabel="Check-out"
                        onDismiss={() => setPickerAberto(false)}
                        visible={pickerAberto}
                    />

                    <Text variant="titleMedium" style={styles.secao}>Hóspedes</Text>
                    <Surface mode="outlined" style={styles.stepperBox} elevation={0}>
                        <Text variant="bodyMedium" style={styles.stepperTexto}>
                            {hospedes} {hospedes === 1 ? "hóspede" : "hóspedes"}
                        </Text>
                        <View style={styles.stepperBotoes}>
                            <IconButton
                                icon="minus"
                                mode="outlined"
                                size={16}
                                disabled={hospedes <= 1}
                                style={styles.botaoStepper}
                                onPress={() => setHospedes((h) => Math.max(1, h - 1))}
                            >
                            </IconButton>

                            <IconButton
                                icon="plus"
                                mode="outlined"
                                size={16}
                                disabled={hospedes >= 20}
                                style={styles.botaoStepper}
                                onPress={() => setHospedes((h) => Math.min(20, h + 1))}
                            >
                            </IconButton>
                        </View>
                    </Surface>

                    <Text variant="titleMedium" style={styles.secao}>Preço máximo por noite</Text>
                    <View
                        style={styles.sliderContainer}
                        onLayout={(e) => {
                            larguraBarraRef.current = e.nativeEvent.layout.width || 1
                        }}
                        {...panSlider.panHandlers}
                    >
                        <View style={styles.trilhaFundo}>
                            <View style={[styles.trilhaAtiva, { width: `${percentualSlider}%` }]}/>
                        </View>
                        <View
                            style={[
                                styles.thumb, { left: `${Math.min(94, Math.max(0, percentualSlider - 3))}%` },
                            ]}
                        />
                    </View>

                    <Text variant="bodyMedium" style={styles.valorPreco}>
                        {precoMaximo ? `Até R$ ${precoMaximo}` : "Sem limite de preço"}
                    </Text>

                    <HelperText
                        type="error"
                        visible={Boolean(erroValidacao)}
                        padding="none"
                        style={styles.erro}
                    >
                        {erroValidacao}
                    </HelperText>

                    <View style={styles.rodape}>
                        <Button
                            mode="outlined"
                            textColor={THEME.colors.textMain}
                            style={styles.botaoLimpar}
                            contentStyle={styles.alturaBotao}
                            onPress={limparTudo}
                        >
                            Limpar
                        </Button>

                        <Button
                            mode="contained"
                            buttonColor={THEME.colors.primary}
                            textColor={THEME.colors.surface}
                            style={styles.botaoAplicar}
                            contentStyle={styles.alturaBotao}
                            onPress={confirmar}
                        >
                            Aplicar
                        </Button>
                    </View>
                </Animated.View>
            </View>
        </Modal>
    )
}

const styles = StyleSheet.create({
    backdrop: {
        flex: 1,
        backgroundColor: "rgba(15, 23, 42, 0.45)",
        justifyContent: "flex-end",
    },
    sheet: {
        backgroundColor: THEME.colors.surface,
        borderTopLeftRadius: THEME.borderRadius.xl,
        borderTopRightRadius: THEME.borderRadius.xl,
        paddingHorizontal: THEME.spacing.lg,
        paddingBottom: THEME.spacing.xl,
        paddingTop: THEME.spacing.sm,
    },
    alcaArea: {
        alignItems: "center",
        paddingVertical: THEME.spacing.xs,
    },
    alca: {
        width: 44,
        height: 5,
        borderRadius: THEME.borderRadius.full,
        backgroundColor: THEME.colors.border,
    },
    dicaArrastar: {
        color: THEME.colors.textSubtle,
        marginTop: 4,
    },
    titulo: {
        ...THEME.typography.title,
        color: THEME.colors.textMain,
        marginTop: THEME.spacing.sm,
        marginBottom: THEME.spacing.md,
    },
    secao: {
        ...THEME.typography.subtitle,
        color: THEME.colors.textMain,
        marginBottom: THEME.spacing.sm,
        marginTop: THEME.spacing.sm,
    },
    linhaDatas: {
        flexDirection: "row",
        gap: THEME.spacing.sm,
    },
    botaoData: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        gap: THEME.spacing.sm,
        borderWidth: 1,
        borderColor: THEME.colors.border,
        borderRadius: THEME.borderRadius.md,
        paddingHorizontal: THEME.spacing.sm,
        height: 44,
        backgroundColor: THEME.colors.background,
    },
    botaoDataAtivo: {
        borderColor: THEME.colors.borderFocus,
    },
    placeholderData: {
        color: THEME.colors.textSubtle,
    },
    textoDataSelecionada: {
        color: THEME.colors.textMain,
    },
    stepperBox: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        borderColor: THEME.colors.border,
        borderRadius: THEME.borderRadius.md,
        paddingLeft: THEME.spacing.md,
        paddingRight: THEME.spacing.xs,
        height: 48,
        backgroundColor: THEME.colors.background,
    },
    stepperTexto: {
        color: THEME.colors.textMain,
    },
    stepperBotoes: {
        flexDirection: "row",
        alignItems: "center",
    },
    botaoStepper: {
        margin: 2,
        borderColor: THEME.colors.border,
        backgroundColor: THEME.colors.surface,
    },
    sliderContainer: {
        height: 32,
        justifyContent: "center",
    },
    trilhaFundo: {
        height: 4,
        borderRadius: THEME.borderRadius.full,
        backgroundColor: THEME.colors.border,
        overflow: "hidden",
    },
    trilhaAtiva: {
        height: "100%",
        backgroundColor: THEME.colors.primary,
    },
    thumb: {
        position: "absolute",
        width: 22,
        height: 22,
        borderRadius: THEME.borderRadius.full,
        backgroundColor: THEME.colors.surface,
        borderWidth: 2,
        borderColor: THEME.colors.primary,
    },
    valorPreco: {
        color: THEME.colors.textMuted,
        textAlign: "right",
    },
    erro: {
        marginTop: THEME.spacing.xs,
    },
    rodape: {
        flexDirection: "row",
        gap: THEME.spacing.md,
        marginTop: THEME.spacing.md,
    },
    alturaBotao: {
        height: 48,
    },
    botaoLimpar: {
        flex: 1,
        borderRadius: THEME.borderRadius.full,
        borderColor: THEME.colors.border,
    },
    botaoAplicar: {
        flex: 1,
        borderRadius: THEME.borderRadius.full,
    }
})

