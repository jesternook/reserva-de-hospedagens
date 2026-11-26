import { Ionicons } from "@expo/vector-icons";
import { THEME } from "../../constants/theme";
import {useCallback, useMemo, useState} from "react";
import {useConexao} from "../../hooks/useConexao";
import {useHospedagem} from "../../hooks/useHospedagem";
import {FlatList, ScrollView, View, StyleSheet, Image} from "react-native";
import {
    ActivityIndicator,
    Button,
    HelperText,
    Surface,
    Text,
} from "react-native-paper";
import CalendarioDisponibilidade from "../../components/hospedagem/CalendarioDisponibilidade";
import {SafeAreaView, useSafeAreaInsets} from "react-native-safe-area-context";

export default function HospedagemDetalhesScreen({ route, navigation }) {
    const insets = useSafeAreaInsets()
    const params = route?.params ?? {}
    const hospedagemId = params.hospedagemId
    const periodoSelecionado = params.periodoSelecionado ?? {
        checkIn: "",
        checkOut: "",
        capacidadeHospedes: "1"
    }

    const [larguraGaleria, setLarguraGaleria] = useState(0)
    const [indiceFoto, setIndiceFoto] = useState(0)
    const [erroConexaoManual, setErroConexaoManual] = useState('')

    const { estaOnline } = useConexao()
    const {
        hospedagem,
        origem,
        avisoOffline,
        carregando,
        erro,
        recarregar
    } = useHospedagem(hospedagemId)



    const fotosUnicas = useMemo(() => {
        const brutas = [
            hospedagem?.fotoCapa,
            ...(Array.isArray(hospedagem?.fotos) ? hospedagem.fotos : []),
        ].filter(Boolean)

        return [...new Set(brutas)]
    }, [hospedagem?.fotoCapa, hospedagem?.fotos])

    const tentarRecarregar = useCallback(() => {
        if (!estaOnline) {
            setErroConexaoManual(
                "Sem conexão com a internet. Verifique sua rede para tentar novamente. "
            )
            return
        }
        setErroConexaoManual("")
        recarregar?.()
    }, [estaOnline, recarregar])

    function aoRolarGaleria(event) {
        if (!larguraGaleria) return
        const deslocamentoX = event.nativeEvent.contentOffset.x
        setIndiceFoto(Math.round(deslocamentoX / larguraGaleria))
    }

    const exibirAvisoOffline = !estaOnline || origem === "cache" || Boolean(avisoOffline)

    const mensagemOffline = !estaOnline
        ? avisoOffline ||
            (origem === "cache"
                ? "Você está offline."
                : "Sem conexão com a internet no momento.")
        : avisoOffline || ""

    const erroExibido = erroConexaoManual || (!estaOnline && !hospedagem ? "Sem conexão com a internet." : erro)

    if (carregando && !hospedagem) {
        return (
            <SafeAreaView style={styles.estadoCentral} edges={["top", "left", "right"]}>
                <ActivityIndicator size="large" color={THEME.colors.primary} />
                <Text variant="bodyMedium" style={styles.textoEstado}>Carregando hospedagem...</Text>
            </SafeAreaView>
        )
    }

    if (erroExibido && !hospedagem) {
        return (
            <SafeAreaView style={styles.estadoCentral} edges={["top", "left", "right"]}>
                <Ionicons
                    name={!estaOnline ? "wifi-outline" : "alert-circle-outline"}
                    size={38}
                    color={THEME.colors.danger}
                />
                <Text variant="bodyMedium" style={styles.textoErro}>{erroExibido}</Text>
                <Button
                    mode="contained"
                    buttonColor={THEME.colors.primary}
                    textColor={THEME.colors.surface}
                    style={styles.botaoArredondado}
                    onPress={tentarRecarregar}
                >
                    Tentar novamente
                </Button>

                {navigation?.canGoBack?.() && (
                    <Button
                        mode="outlined"
                        textColor={THEME.colors.textMain}
                        style={styles.botaoSecundario}
                        onPress={() => navigation.goBack()}
                    >
                        Voltar para a busca
                    </Button>
                )}
            </SafeAreaView>
        )
    }

    if (!hospedagem) {
        return (
            <SafeAreaView style={styles.estadoCentral} edges={["top", "left", "right"]}>
                <Text variant="bodyMedium" style={styles.textoEstado}>Hospedagem não encontrada.</Text>

                {navigation?.canGoBack?.() && (
                    <Button
                        mode="outlined"
                        style={styles.botaoSecundario}
                        onPress={() => navigation.goBack()}
                    >
                        Voltar para a busca
                    </Button>
                )}
            </SafeAreaView>
        )
    }

    return (
        <SafeAreaView style={styles.tela} edges={["left", "right"]}>
            <ScrollView
                contentContainerStyle={[
                    styles.conteudo,
                    { paddingBottom: THEME.spacing.xl + insets.bottom }
                ]}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.barraTopo}>
                    <Button
                        mode="outlined"
                        icon="arrow-left"
                        compact
                        textColor={THEME.colors.textMain}
                        style={styles.botaoVoltar}
                        onPress={() => navigation.goBack?.()}
                    >
                        Voltar para a busca
                    </Button>
                </View>

                {exibirAvisoOffline && (
                    <Surface mode="outlined" style={styles.avisoCache} elevation={0}>
                        <Ionicons
                            name="cloud-offline-outline"
                            size={16}
                            color={THEME.colors.warning}
                        />
                        <Text variant="labelSmall" style={styles.textoAvisoCache}>{mensagemOffline}</Text>
                    </Surface>
                )}

                {erroExibido ? (
                    <HelperText type="error" visible padding="none">
                        {erroExibido}
                    </HelperText>
                    ) : null}

                <View
                    style={styles.galeriaContainer}
                    onLayout={(e) => setLarguraGaleria(e.nativeEvent.layout.width)}
                >
                    {fotosUnicas.length > 0 && larguraGaleria > 0 ? (
                        <>
                            <FlatList
                                data={fotosUnicas}
                                horizontal
                                pagingEnabled
                                showsHorizontalScrollIndicator={false}
                                keyExtractor={(uri, index) => `${hospedagem.id}-detalhe-foto-${index}`}
                                onMomentumScrollEnd={aoRolarGaleria}
                                renderItem={({ item }) => (
                                    <Image
                                        source={{ uri: item }}
                                        style={{ width: larguraGaleria, height: 240 }}
                                        resizeMode="cover"
                                    />
                                )}
                            />

                            {fotosUnicas.length > 1 && (
                                <View style={styles.indicadores}>
                                    {fotosUnicas.map((_, index) => (
                                        <View
                                            key={index}
                                            style={[
                                                styles.ponto,
                                                index === indiceFoto && styles.pontoAtivo
                                            ]}
                                        />
                                    ))}
                                </View>
                            )}
                        </>
                    ) : (
                        <View style={styles.placeholderFoto}>
                            <Ionicons
                                name="home-outline"
                                size={40}
                                color={THEME.colors.textSubtle}
                            />
                            <Text variant="bodyMedium" style={styles.textoEstado}>Sem foto disponível</Text>
                        </View>
                    )}
                </View>

                <Surface mode="outlined" style={styles.cartaoInfo} elevation={0}>
                    <Text variant="titleLarge" style={styles.titulo}>{hospedagem.titulo}</Text>

                    <View style={styles.linhaLocal}>
                        <Ionicons
                            name="location-outline"
                            size={16}
                            color={THEME.colors.textMuted}
                        />
                        <Text variant="bodyMedium" style={styles.localTexto}>
                            {hospedagem.cidade}
                            {hospedagem.estado ? `, ${hospedagem.estado}` : ""}
                        </Text>
                    </View>

                    <Text variant="bodyMedium" style={styles.capacidadeTexto}>
                        Capacidade:{" "}
                        <Text style={styles.destaqueTexto}>
                            {hospedagem.capacidadeHospedes}
                        </Text>{" "}
                        hóspede(s)
                    </Text>

                    {hospedagem.descricao ? (
                        <Text variant="bodyMedium" style={styles.descricao}>{hospedagem.descricao}</Text>
                    ) : null}
                </Surface>

                <CalendarioDisponibilidade
                    hospedagemId={hospedagem.id}
                    periodoInicial={periodoSelecionado}
                    capacidadeMaxima={hospedagem.capacidadeHospedes}
                    precoPorNoite={hospedagem.precoPorNoite}
                />

                <Button
                    mode="contained"
                    disabled
                    style={styles.botaoReservar}
                    contentStyle={styles.alturaBotaoReservar}
                    labelStyle={styles.textoBotaoReservar}
                >
                    Reservar
                </Button>
            </ScrollView>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    tela: {
        flex: 1,
        backgroundColor: THEME.colors.background,
    },
    conteudo: {
        padding: THEME.spacing.md,
        paddingBottom: THEME.spacing.xl,
        gap: THEME.spacing.md,
    },
    barraTopo: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    botaoVoltar: {
        borderRadius: THEME.borderRadius.full,
        borderColor: THEME.colors.border,
        backgroundColor: THEME.colors.surface,
    },
    textoVoltar: {
        ...THEME.typography.caption,
        fontWeight: "600",
    },
    avisoCache: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        padding: THEME.spacing.sm,
        borderRadius: THEME.borderRadius.md,
        backgroundColor: THEME.colors.surface,
        borderColor: THEME.colors.warning,
    },
    textoAvisoCache: {
        flex: 1,
        color: THEME.colors.textMain,
    },
    galeriaContainer: {
        height: 240,
        borderRadius: THEME.borderRadius.lg,
        overflow: "hidden",
        borderWidth: 1,
        borderColor: THEME.colors.border,
        backgroundColor: THEME.colors.surfaceHover,
    },
    placeholderFoto: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        gap: THEME.spacing.xs,
    },
    indicadores: {
        position: "absolute",
        bottom: 10,
        alignSelf: "center",
        flexDirection: "row",
        gap: 6,
    },
    ponto: {
        width: 7,
        height: 7,
        borderRadius: THEME.borderRadius.full,
        backgroundColor: "rgba(255,255,255,0.55)",
    },
    pontoAtivo: {
        backgroundColor: THEME.colors.surface,
        width: 9,
    },
    cartaoInfo: {
        backgroundColor: THEME.colors.surface,
        borderRadius: THEME.borderRadius.lg,
        borderColor: THEME.colors.border,
        padding: THEME.spacing.md,
        gap: THEME.spacing.xs,
    },
    titulo: {
        ...THEME.typography.title,
        color: THEME.colors.textMain,
    },
    linhaLocal: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
        marginTop: 2,
    },
    localTexto: {
        color: THEME.colors.textMuted,
    },
    capacidadeTexto: {
        color: THEME.colors.textMuted,
    },
    destaqueTexto: {
        fontWeight: "700",
        color: THEME.colors.textMain,
    },
    descricao: {
        color: THEME.colors.textMain,
        marginTop: THEME.spacing.xs,
        lineHeight: 22,
    },
    botaoReservar: {
        borderRadius: THEME.borderRadius.full,
    },
    alturaBotaoReservar: {
        height: 50,
    },
    textoBotaoReservar: {
        ...THEME.typography.subtitle,
    },
    estadoCentral: {
        flex: 1,
        padding: THEME.spacing.lg,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: THEME.colors.background,
        gap: THEME.spacing.sm,
    },
    textoEstado: {
        color: THEME.colors.textMuted,
        textAlign: "center",
    },
    textoErro: {
        color: THEME.colors.danger,
        textAlign: "center",
    },
    botaoArredondado: {
        borderRadius: THEME.borderRadius.full,
    },
    botaoSecundario: {
        borderRadius: THEME.borderRadius.full,
        borderColor: THEME.colors.border,
        backgroundColor: THEME.colors.surface,
    }
})