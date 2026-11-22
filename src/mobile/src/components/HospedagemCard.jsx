import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { THEME } from '../constants/theme';

const FOTO_PADRAO =
  'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=400&q=80';

export const HospedagemCard = ({
  hospedagem,
  onEditar,
  onGerenciarDatas,
  onAlternarStatus,
  onExcluir,
}) => {
  const isPublicado = hospedagem.status === 'PUBLICADO';

  return (
    <View style={styles.card} testID={`card-hospedagem-${hospedagem.id}`}>
      <View style={styles.linhaSuperior}>
        <Image
          source={{
            uri:
              hospedagem.fotoCapa ||
              (hospedagem.fotos && hospedagem.fotos[0]?.url) ||
              FOTO_PADRAO,
          }}
          accessibilityLabel={hospedagem.titulo}
          style={styles.thumbnail}
        />

        <View style={styles.informacoes}>
          <View style={styles.linhaTitulo}>
            <Text style={styles.cardTitulo} numberOfLines={2}>
              {hospedagem.titulo}
            </Text>

            <TouchableOpacity
              onPress={() => onExcluir(hospedagem)}
              accessibilityLabel="Excluir acomodação"
              style={styles.botaoMenu}
            >
              <Text style={styles.botaoMenuTexto}>⋮</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.localizacao}>
            {hospedagem.cidade && hospedagem.estado
              ? `${hospedagem.cidade}, ${hospedagem.estado}`
              : 'Localização'}{' '}
            • {hospedagem.capacidadeHospedes || 2} hóspedes
          </Text>

          <View style={styles.linhaPreco}>
            <View
              style={[
                styles.badgeStatus,
                { backgroundColor: isPublicado ? THEME.colors.successBg : THEME.colors.warningBg },
              ]}
              testID={`badge-status-${hospedagem.id}`}
            >
              <Text
                style={[
                  styles.badgeStatusTexto,
                  { color: isPublicado ? THEME.colors.success : THEME.colors.warning },
                ]}
              >
                {hospedagem.status}
              </Text>
            </View>

            <Text style={styles.preco}>
              R$ {Number(hospedagem.precoPorNoite || 0).toFixed(2)}
              <Text style={styles.precoSufixo}> / noite</Text>
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.linhaAcoes}>
        <TouchableOpacity onPress={() => onEditar(hospedagem)} style={styles.botaoAcao}>
          <Text style={styles.botaoAcaoTexto}>Editar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => onGerenciarDatas(hospedagem)}
          style={[styles.botaoAcao, { flex: 1.3 }]}
        >
          <Text style={styles.botaoAcaoTexto}>Gerenciar datas</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => onAlternarStatus(hospedagem)}
          style={[
            styles.botaoAcao,
            !isPublicado && {
              backgroundColor: THEME.colors.primaryLight,
              borderColor: THEME.colors.primary,
            },
          ]}
        >
          <Text
            style={[
              styles.botaoAcaoTexto,
              { fontWeight: '700' },
              !isPublicado && { color: THEME.colors.primary },
            ]}
          >
            {isPublicado ? 'Pausar' : 'Publicar'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: THEME.colors.surface,
    borderRadius: THEME.borderRadius.xl,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    padding: THEME.spacing.md,
    marginBottom: THEME.spacing.md,
    elevation: 2,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
  },
  linhaSuperior: {
    flexDirection: 'row',
    gap: THEME.spacing.md,
    alignItems: 'flex-start',
  },
  thumbnail: {
    width: 88,
    height: 88,
    borderRadius: THEME.borderRadius.lg,
    backgroundColor: THEME.colors.surfaceHover,
  },
  informacoes: {
    flex: 1,
  },
  linhaTitulo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  cardTitulo: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    color: THEME.colors.textMain,
    lineHeight: 21,
  },
  botaoMenu: {
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  botaoMenuTexto: {
    fontSize: 16,
    color: THEME.colors.textMuted,
  },
  localizacao: {
    marginTop: 4,
    fontSize: 13,
    color: THEME.colors.textMuted,
  },
  linhaPreco: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: THEME.spacing.sm,
    marginTop: 6,
  },
  badgeStatus: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: THEME.borderRadius.full,
  },
  badgeStatusTexto: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  preco: {
    fontSize: 14,
    fontWeight: '700',
    color: THEME.colors.textMain,
  },
  precoSufixo: {
    fontSize: 12,
    fontWeight: '400',
    color: THEME.colors.textMuted,
  },
  linhaAcoes: {
    flexDirection: 'row',
    gap: 8,
    marginTop: THEME.spacing.md,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: THEME.colors.border,
  },
  botaoAcao: {
    flex: 1,
    paddingHorizontal: 10,
    paddingVertical: 8,
    backgroundColor: THEME.colors.surface,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    borderRadius: THEME.borderRadius.full,
    alignItems: 'center',
  },
  botaoAcaoTexto: {
    fontSize: 12,
    fontWeight: '600',
    color: THEME.colors.textMain,
  },
});

export default HospedagemCard;
