import { THEME } from "../../constants/theme";
import {useMemo, useState} from "react";
import { FlatList, Image, StyleSheet, View } from "react-native";
import { Card, Text } from "react-native-paper";
import { Ionicons } from "@expo/vector-icons";

export default function CardHospedagem({ hospedagem, onPress}) {
    const [larguraCard, setLarguraCard] = useState(0)
    const [indiceFoto, setIndiceFoto] = useState(0)

    const listaFotos = useMemo(() => {
        const brutas = [hospedagem?.fotoCapa,
            ...(Array.isArray(hospedagem?.fotos) ? hospedagem.fotos : []),
        ].filter(Boolean);

        return [...new Set(brutas)]
    }, [hospedagem?.fotoCapa, hospedagem?.fotos])

    function aoRolarFotos(event) {
        if (!larguraCard) return
        const deslocamentX = event.nativeEvent.contentOffset.x
        setIndiceFoto(Math.round(deslocamentX / larguraCard))
    }

    return (
        <Card
            mode="outlined"
            style={styles.card}
            onPress={() => {
                onPress?.(hospedagem) }}
            onLayout={(e) => setLarguraCard(e.nativeEvent.layout.width)}
        >
            <View style={styles.areaFoto}>
                {listaFotos.length > 0 && larguraCard > 0 ? (
                    <>
                        <FlatList
                            data={listaFotos}
                            horizontal
                            pagingEnabled
                            showsHorizontalScrollIndicator={false}
                            keyExtractor={(item, index) => `${hospedagem.id}-foto-${index}`}
                            onMomentumScrollEnd={aoRolarFotos}
                            renderItem={({ item }) => (
                                <Image
                                    source={{ uri: item }}
                                    style={{ width: larguraCard, height: 190 }}
                                    resizeMode="cover"
                                />
                            )}
                        />
                        {listaFotos.length > 1 && (
                            <View style={styles.indicadores}>
                                {listaFotos.map((_, index) => (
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
                        <Ionicons name="home-outline" size={36} color={THEME.colors.textSubtle} />
                        <Text variant="labelSmall" style={styles.placeholderTexto}>Sem foto disponível</Text>
                    </View>
                )}
            </View>

            <Card.Content style={styles.conteudo}>
                <Text variant="titleMedium" style={styles.titulo} numberOfLines={1}>
                    {hospedagem.titulo}
                </Text>

                <View style={styles.linhaInferior}>
                    <Text variant="bodyMedium" style={styles.subtitulo}>
                        {hospedagem.cidade}
                        {hospedagem.estado ? `, ${hospedagem.estado}` : ""} • Até{" "}
                        {hospedagem.capacidadeHospedes} hóspedes
                    </Text>

                    <Text style={styles.preco}>
                        R$ {hospedagem.precoPorNoite}
                        <Text style={styles.periodo}>/noite</Text>
                    </Text>
                </View>
            </Card.Content>
        </Card>
    )
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: THEME.colors.surface,
        borderRadius: THEME.borderRadius.lg,
        borderColor: THEME.colors.border,
        overflow: "hidden",
        marginBottom: THEME.spacing.md,
    },
    areaFoto: {
        height: 190,
        backgroundColor: THEME.colors.surfaceHover,
    },
    placeholderFoto: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        gap: THEME.spacing.xs,
    },
    placeholderTexto: {
        color: THEME.colors.textSubtle,
    },
    indicadores: {
        position: "absolute",
        bottom: 10,
        alignSelf: "center",
        flexDirection: "row",
        gap: 6,
    },
    ponto: {
        width: 6,
        height: 6,
        borderRadius: THEME.borderRadius.full,
        backgroundColor: "rgba(255,255,255,0.55)",
    },
    pontoAtivo: {
        backgroundColor: THEME.colors.surface,
        width: 8,
    },
    conteudo: {
        paddingTop: THEME.spacing.md,
        paddingBottom: THEME.spacing.md,
    },
    titulo: {
        ...THEME.typography.subtitle,
        color: THEME.colors.textMain,
    },
    linhaInferior: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: THEME.spacing.xs,
        gap: THEME.spacing.sm,
    },
    subtitulo: {
        flex: 1,
        color: THEME.colors.textMuted,
    },
    preco: {
        ...THEME.typography.price,
        color: THEME.colors.textMain,
    },
    periodo: {
        ...THEME.typography.body,
        fontWeight: "400",
        color: THEME.colors.textMuted,
    }
})

