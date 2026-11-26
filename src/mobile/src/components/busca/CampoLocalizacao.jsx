import { Keyboard, StyleSheet, View } from "react-native";
import {
    ActivityIndicator,
    Button,
    Divider,
    HelperText,
    List,
    Searchbar,
    Surface,
    Text,
} from "react-native-paper";
import { THEME } from "../../constants/theme";
import {useEffect, useState} from "react";
import {useLocalidades} from "../../hooks/useLocalidades";

function normalizarUf(estado = "") {
    const limpo = String(estado).trim().toUpperCase()
    return /^[A-Z]{2}$/.test(limpo) ? limpo : ""
}

function formatarRotuloLocal(cidade = "", estado = "") {
    const uf = normalizarUf(estado)
    if (!cidade) return ""
    return uf ? `${cidade}, ${uf}` : cidade
}


export default function CampoLocalizacao({ valor, onSelecionarLocalidade }) {
    const cidadeInicial = typeof valor === "string" ? valor : valor?.cidade ?? ""
    const estadoInicial = typeof valor ===  "string" ? "" : valor?.estado ?? ""

    const [texto, setTexto] = useState(() =>
        formatarRotuloLocal(cidadeInicial, estadoInicial)
    )
    const [aberto, setAberto] = useState(false)

    const {
        sugestoes,
        buscasRecentes,
        carregando,
        buscandoGps,
        erro,
        obterLocalizacaoGps,
    } = useLocalidades(texto)

    useEffect(() => {
        setTexto(formatarRotuloLocal(cidadeInicial, estadoInicial))
    }, [cidadeInicial, estadoInicial])

    function confirmarLocalidade({ cidade = "", estado = "" }) {
        const cidadeLimpa = cidade.trim()
        const ufLimpa = normalizarUf(estado)

        setTexto(formatarRotuloLocal(cidadeLimpa, ufLimpa))
        setAberto(false)
        Keyboard.dismiss()

        onSelecionarLocalidade?.({
            cidade: cidadeLimpa,
            estado: ufLimpa,
        })
    }

    function limparCampo() {
        setTexto("")
        setAberto(false)
        onSelecionarLocalidade?.({
            cidade: "",
            estado: "",
        })
    }

    function confirmarTextoLivre() {
        const bruto = texto.trim()

        if (!bruto) {
            limparCampo()
            return
        }

        const [parteCidade, parteUf] = bruto.split(",").map((p) => p.trim())
        confirmarLocalidade({
            cidade: parteCidade || bruto,
            estado: parteUf || "",
        })
    }

    async function usarGps() {
        const local = await obterLocalizacaoGps()
        if (local?.cidade) {
            confirmarLocalidade({
                cidade: local.cidade,
                estado: local.estado,
            })
        }
    }

    return (
        <View style={styles.wrapper}>
            <Searchbar
                value={texto}
                placeholder="Destino"
                iconColor={THEME.colors.primary}
                placeholderTextColor={THEME.colors.textSubtle}
                returnKeyType="search"
                autoCorrect={false}
                style={[styles.searchbar, aberto && styles.searchbarFocada]}
                inputStyle={styles.searchbarInput}
                onFocus={() => setAberto(true)}
                onChangeText={(novoTexto) => {setTexto(novoTexto)
                    if (!aberto) setAberto(true)}}
                onClearIconPress={limparCampo}
                onSubmitEditing={confirmarTextoLivre}
            />

            {aberto && (
                <Surface>
                    <List.Item
                        title={ buscandoGps ? "Obtendo localização..." : "Usar minha localização atual"}
                        titleStyle={styles.textoGps}
                        disabled={buscandoGps}
                        onPress={usarGps}
                        style={styles.itemLista}
                        left={(props) => buscandoGps ? (
                            <ActivityIndicator
                                size="small"
                                color={THEME.colors.primary}
                                style={styles.iconeGpsCarregando}
                            />
                        ) : (
                            <List.Icon
                                {...props}
                                icon="crosshairs-gps"
                                color={THEME.colors.primary}
                            />
                        )}
                    />

                    <Divider />

                    {erro ? (
                        <HelperText type="error" visible={Boolean(erro)}>
                            {erro}
                        </HelperText>
                    ) : null}

                    {carregando && texto.trim().length >=2 && (
                        <Text variant="labelSmall" style={styles.avisoCarregando}>
                            Carregando localidades...
                        </Text>
                    )}

                    {texto.trim().length > 0 ? (
                        sugestoes.map((item) => (
                            <List.Item
                                key={String(item.id)}
                                title={`${item.cidade}${item.estado ? `, ${item.estado}` : ""}`}
                                titleStyle={styles.textoItem}
                                style={styles.itemLista}
                                left={(props) => (
                                    <List.Icon
                                        {...props}
                                        icon="map-marker-outline"
                                        color={THEME.colors.textMuted}
                                    />
                                )}
                                onPress={() => confirmarLocalidade({cidade: item.cidade, estado: item.estado})}
                            />
                        ))
                    ) : buscasRecentes.length > 0 ? (
                        <>
                            <Text variant="labelSmall" style={styles.secaoTitulo}>
                                Buscas recentes
                            </Text>
                            {buscasRecentes.map((cidade) => (
                                <List.Item
                                    key={cidade}
                                    title={cidade}
                                    titleStyle={styles.textoItem}
                                    style={styles.itemLista}
                                    left={(props) => (
                                        <List.Icon
                                            {...props}
                                            icon="history"
                                            color={THEME.colors.textMuted}
                                        />
                                    )}
                                    onPress={() => confirmarLocalidade({cidade, estado: ""})}
                                />
                            ))}
                        </>
                    ) : null}

                    <Divider />

                    <View style={styles.fecharPainel}>
                        <Button
                            mode="text"
                            compact
                            textColor={THEME.colors.textMuted}
                            onPress={() => {
                                setAberto(false)
                                Keyboard.dismiss()
                            }}
                        >
                            Fechar
                        </Button>
                    </View>
                </Surface>
            )}
        </View>
    )
}

const styles = StyleSheet.create({
    wrapper: {
        zIndex: 20,
    },
    searchbar: {
        backgroundColor: THEME.colors.surface,
        borderWidth: 1,
        borderColor: THEME.colors.border,
        borderRadius: THEME.borderRadius.full,
        height: 48,
        elevation: 0,
    },
    searchbarFocada: {
        borderColor: THEME.colors.borderFocus,
    },
    searchbarInput: {
        ...THEME.typography.body,
        color: THEME.colors.textMain,
        minHeight: 0,
    },
    dropdown: {
        marginTop: THEME.spacing.xs,
        backgroundColor: THEME.colors.surface,
        borderRadius: THEME.borderRadius.lg,
        borderWidth: 1,
        borderColor: THEME.colors.border,
        paddingHorizontal: THEME.spacing.xs,
        paddingTop: THEME.spacing.xs,
    },
    itemLista: {
        paddingVertical: 2,
    },
    iconeGpsCarregando: {
        marginLeft: THEME.spacing.md,
        marginRight: THEME.spacing.sm,
    },
    textoGps: {
        ...THEME.typography.body,
        fontWeight: "600",
        color: THEME.colors.primary,
    },
    secaoTitulo: {
        color: THEME.colors.textMuted,
        marginTop: THEME.spacing.sm,
        marginBottom: THEME.spacing.xs,
        paddingHorizontal: THEME.spacing.md,
    },
    textoItem: {
        ...THEME.typography.body,
        color: THEME.colors.textMain,
    },
    avisoCarregando: {
        color: THEME.colors.textMuted,
        paddingVertical: THEME.spacing.xs,
        paddingHorizontal: THEME.spacing.md,
    },
    fecharPainel: {
        alignItems: "flex-end",
        paddingVertical: 2,
    }
})