import { useConexao } from "../hooks/useConexao.js";
import {useCallback, useMemo, useState} from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, FlatList, StyleSheet } from "react-native";
import {
    ActivityIndicator,
    Button,
    Chip,
    Surface,
    Text,
} from "react-native-paper";
import { Ionicons } from "@expo/vector-icons";
import { THEME } from "../constants/theme";
import {useBuscaHospedagens} from "../hooks/useBuscaHospedagens";
import CampoLocalizacao from "../components/busca/CampoLocalizacao";
import {formatarDataExibicao} from "../utils/datas";
import FiltrosBottomSheet from "../components/busca/FiltrosBottomSheet";
import CardHospedagem from "../components/busca/CardHospedagem";

const FILTROS_INICIAIS = {
    cidade: "",
    estado: "",
    checkIn: "",
    checkOut: "",
    capacidadeHospedes: "",
    precoMaximo: ""
}

export function HomeScreen({ navigation }) {
    const { estaOnline } = useConexao()
    const [erroConexaoManual, setErroConexaoManual] = useState('')

    const [filtros, setFiltros] = useState(FILTROS_INICIAIS)
    const [modalFiltrosAberto, setModalFiltrosAberto] = useState(false)

    const {
        hospedagens = [],
        totalRegistros = 0,
        origem,
        avisoOffline,
        temMais,
        carregando,
        carregandoMais,
        erro,
        carregarMais,
        recarregar,
    } = useBuscaHospedagens(filtros)

    const tentarAtualizar = useCallback(() => {
        if (!estaOnline) {
            setErroConexaoManual("Sem conexão com a internet. Verifique sua rede para atualizar os resultados.")

            return
        }
        setErroConexaoManual("")
        recarregar?.()
    }, [estaOnline, recarregar])

    const quantidadeFiltrosAtivos = useMemo(() => {
        let count = 0
        if (filtros.checkIn && filtros.checkOut) count += 1
        if (Number(filtros.capacidadeHospedes) > 1) count += 1
        if (filtros.precoMaximo) count += 1
        return count
    }, [filtros])

    const atualizarLocalidade = useCallback(({ cidade, estado }) => {
        setFiltros((atual) => ({
            ...atual,
            cidade,
            estado
        }))
    }, [])

    const aplicarFiltrosSheet = useCallback((novosFiltros) => {
        setFiltros((atual) => ({
            ...atual,
            ...novosFiltros,
        }))
    }, [])

    const limparFiltros = useCallback(() => {
        setErroConexaoManual("")
        setFiltros((atual) => ({
            cidade: atual.cidade,
            estado: atual.estado,
            checkIn: "",
            checkOut: "",
            capacidadeHospedes: "",
            precoMaximo: "",
        }))
    }, [])

    const abrirDetalhes = useCallback(
        (hospedagem) => {
            navigation?.navigate?.("HospedagemDetalhes", {
                hospedagemId: hospedagem.id,
                periodoSelecionado: {
                    checkIn: filtros.checkIn || "",
                    checkOut: filtros.checkOut || "",
                    capacidadeHospedes: filtros.capacidadeHospedes || "1",
                }
            })
        },
        [navigation, filtros.checkIn, filtros.checkOut, filtros.capacidadeHospedes]
    )

    const exibirAvisoOffline = !estaOnline || origem === "cache" || Boolean(avisoOffline)
    const mensagemOffline = !estaOnline
        ? avisoOffline || (origem === "cache"
            ? "Você está offline."
            : "Sem conexão com a internet no momento.")
        : avisoOffline || ""

    const erroExibido = erroConexaoManual || (!estaOnline && !hospedagens.length ? "Sem conexão com a internet."  : erro)

    const renderCabecalho = useMemo(
        () => (
            <SafeAreaView style={styles.cabecalho} edges={["top", "left", "right"]}>
                <Text variant="titleLarge" style={styles.titulo}>Encontre sua hospedagem</Text>

                <CampoLocalizacao
                    valor={{ cidade: filtros.cidade, estado: filtros.estado }}
                    onSelecionarLocalidade={atualizarLocalidade}
                />

                <View style={styles.barraChips}>
                    <Chip
                        mode={quantidadeFiltrosAtivos > 0 ? "flat" : "outlined"}
                        selected={quantidadeFiltrosAtivos > 0}
                        showSelectedCheck={false}
                        icon={() => (
                            <Ionicons
                                name="options-outline"
                                size={16}
                                color={quantidadeFiltrosAtivos > 0 ? THEME.colors.surface : THEME.colors.textMain}
                            />
                        )}
                        style={[
                            styles.chipBase,
                            quantidadeFiltrosAtivos > 0 && styles.chipAtivo
                        ]}
                        textStyle={[
                            styles.textoChip,
                            quantidadeFiltrosAtivos > 0 && styles.textoChipAtivo
                        ]}
                        onPress={() => setModalFiltrosAberto(true)}
                    >
                        Filtros
                        {quantidadeFiltrosAtivos > 0 ? ` (${quantidadeFiltrosAtivos})` : ""}
                    </Chip>

                    {filtros.checkIn && filtros.checkOut ? (
                        <Chip
                            mode="outlined"
                            style={styles.chipBase}
                            textStyle={styles.textoChipSecundario}
                            onPress={() => setModalFiltrosAberto(true)}
                        >
                                {formatarDataExibicao(filtros.checkIn)} -{" "}
                                {formatarDataExibicao(filtros.checkOut)}
                        </Chip>
                    ) : null}

                    {Number(filtros.capacidadeHospedes) > 1 ? (
                        <Chip
                            mode="outlined"
                            style={styles.chipBase}
                            textStyle={styles.textoChipSecundario}
                            onPress={() => setModalFiltrosAberto(true)}
                        >
                            {filtros.capacidadeHospedes} hóspedes
                        </Chip>
                    ) : null}

                    {filtros.precoMaximo ? (
                        <Chip
                            mode="outlined"
                            style={styles.chipBase}
                            textStyle={styles.textoChipSecundario}
                            onPress={() => setModalFiltrosAberto(true)}
                        >
                            Até R$ {filtros.precoMaximo}
                        </Chip>
                    ) : null }

                    {quantidadeFiltrosAtivos > 0 ? (
                        <Button
                            mode="text"
                            compact
                            textColor={THEME.colors.primary}
                            labelStyle={styles.linkLimpar}
                            onPress={limparFiltros}
                        >
                            Limpar
                        </Button>
                    ) : null}
                </View>

                {exibirAvisoOffline && (
                    <Surface style={styles.avisoCache}>
                        <Ionicons name="cloud-offline-outline" size={16} color={THEME.colors.warning}/>
                        <Text variant="labelSmall" style={styles.textoAvisoCache}>{mensagemOffline}</Text>
                    </Surface>
                )}

                {!carregando && !erroExibido && (
                    <Text variant="labelSmall" style={styles.contador}>
                        {totalRegistros > 0 ? totalRegistros : hospedagens.length}{" "}
                        hospedagem(ns) encontradas(s)
                    </Text>
                )}
            </SafeAreaView>
        ),
        [
            filtros,
            atualizarLocalidade,
            quantidadeFiltrosAtivos,
            limparFiltros,
            exibirAvisoOffline,
            mensagemOffline,
            carregando,
            erroExibido,
            totalRegistros,
            hospedagens.length,
        ]
    )

    const renderRodape = () => {
        if (carregandoMais) {
            return (
                <View style={styles.rodapeLista}>
                    <ActivityIndicator size="small" color={THEME.colors.primary}/>
                </View>
            )
        }
        return null
    }

    const renderVazio = () => {
        if (carregando) {
            return (
                <View style={styles.estadoCentral}>
                    <ActivityIndicator size="large" color={THEME.colors.primary} />
                    <Text variant="bodyMedium" style={styles.textoEstado}>Buscando hospedagens...</Text>
                </View>
            )
        }

        if (erroExibido) {
            return (
                <View style={styles.estadoCentral}>
                    <Ionicons
                        name={!estaOnline ? "wifi-outline" : "alert-circle-outline"}
                        size={28}
                        color={THEME.colors.danger}
                    />
                    <Text variant="bodyMedium" style={styles.textoErro}>{erroExibido}</Text>
                    <Button
                        mode="contained"
                        buttonColor={THEME.colors.primary}
                        textColor={THEME.colors.surface}
                        style={styles.botaoTentar}
                        onPress={tentarAtualizar}
                    >
                        Tentar novamente
                    </Button>
                </View>
            )
        }

        return (
            <View style={styles.estadoCentral}>
                <Text variant="bodyMedium" style={styles.textoEstado}>
                    Nenhuma hospedagem encontrada para os critérios informados.
                </Text>
            </View>
        )
    }

    return (
        <View style={styles.tela}>
            <FlatList
                data={erroExibido ? [] : hospedagens}
                keyExtractor={(item) => String(item.id)}
                ListHeaderComponent={renderCabecalho}
                ListEmptyComponent={renderVazio}
                ListFooterComponent={renderRodape}
                contentContainerStyle={styles.listaConteudo}
                refreshing={Boolean(carregando && hospedagens.length > 0)}
                onRefresh={tentarAtualizar}
                onEndReachedThreshold={0.4}
                onEndReached={() => {
                    if (estaOnline && temMais && !carregandoMais && !carregando) {
                        carregarMais?.()
                    }
                }}
                renderItem={({ item }) => (
                    <CardHospedagem hospedagem={item} onPress={abrirDetalhes} />
                )}
            />
            <FiltrosBottomSheet
                visivel={modalFiltrosAberto}
                filtrosAtuais={filtros}
                onFechar={() => setModalFiltrosAberto(false)}
                onAplicar={aplicarFiltrosSheet}
            />
        </View>
    )
}

export default HomeScreen

const styles = StyleSheet.create({
    tela: {
        flex: 1,
        backgroundColor: THEME.colors.background,
    },
    listaConteudo: {
        padding: THEME.spacing.md,
        paddingBottom: THEME.spacing.xl,
        flexGrow: 1,
    },
    cabecalho: {
        gap: THEME.spacing.sm,
        marginBottom: THEME.spacing.sm,
    },
    titulo: {
        ...THEME.typography.title,
        color: THEME.colors.textMain,
    },
    barraChips: {
        flexDirection: "row",
        flexWrap: "wrap",
        alignItems: "center",
        gap: THEME.spacing.xs,
    },
    chipBase: {
        borderRadius: THEME.borderRadius.full,
        borderColor: THEME.colors.border,
        backgroundColor: THEME.colors.surface,
    },
    chipAtivo: {
        backgroundColor: THEME.colors.primary,
        borderColor: THEME.colors.primary,
    },
    textoChip: {
        ...THEME.typography.caption,
        fontWeight: "600",
        color: THEME.colors.textMain,
    },
    textoChipAtivo: {
        color: THEME.colors.surface,
    },
    textoChipSecundario: {
        ...THEME.typography.caption,
        color: THEME.colors.textMain,
    },
    linkLimpar: {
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
        borderWidth: 1,
        borderColor: THEME.colors.warning,
    },
    textoAvisoCache: {
        flex: 1,
        color: THEME.colors.textMain,
    },
    contador: {
        color: THEME.colors.textMuted,
    },
    estadoCentral: {
        paddingVertical: THEME.spacing.xl,
        alignItems: "center",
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
    botaoTentar: {
        borderRadius: THEME.borderRadius.full,
    },
    rodapeLista: {
        paddingVertical: THEME.spacing.md,
        alignItems: "center",
    }
});