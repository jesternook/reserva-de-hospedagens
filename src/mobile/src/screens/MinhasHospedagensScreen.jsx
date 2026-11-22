import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  Alert,
} from 'react-native';
import { THEME } from '../constants/theme';
import gestaoHospedagemService from '../services/gestaoHospedagemService';
import HospedagemCard from '../components/HospedagemCard';
import GerenciarBloqueioModal from '../components/GerenciarBloqueioModal';
import ConfirmarExclusaoModal from '../components/ConfirmarExclusaoModal';

export const MinhasHospedagensScreen = ({ navigation, onNovaHospedagem, onEditarHospedagem }) => {
  const [abaAtiva, setAbaAtiva] = useState('anuncios');

  const [hospedagens, setHospedagens] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [origemDados, setOrigemDados] = useState('servidor');
  const [mensagemSucesso, setMensagemSucesso] = useState(null);

  const [filtroStatus, setFiltroStatus] = useState('TODAS');
  const [buscaTexto, setBuscaTexto] = useState('');

  const [hospedagemBloqueio, setHospedagemBloqueio] = useState(null);
  const [hospedagemExclusao, setHospedagemExclusao] = useState(null);

  const carregarHospedagens = async () => {
    setCarregando(true);
    try {
      const resultado = await gestaoHospedagemService.listarMinhasPropriedades();
      setHospedagens(resultado.dados || []);
      setOrigemDados(resultado.origem || 'servidor');
    } catch {
    } finally {
      setCarregando(false);
    }
  };

  useEffect(() => {
    carregarHospedagens();
    if (navigation?.addListener) {
      const unsubscribe = navigation.addListener('focus', carregarHospedagens);
      return unsubscribe;
    }
  }, []);

  const handleAlternarStatus = async (item) => {
    try {
      await gestaoHospedagemService.alternarStatus(item.id, item.status);
      setMensagemSucesso(
        `Status de "${item.titulo}" alterado para ${item.status === 'PUBLICADO' ? 'PAUSADO' : 'PUBLICADO'}.`
      );
      setTimeout(() => setMensagemSucesso(null), 3000);
      carregarHospedagens();
    } catch (err) {
      Alert.alert('Erro', err.message || 'Erro ao alterar status.');
    }
  };

  const hospedagensFiltradas = hospedagens.filter((h) => {
    if (h.status === 'EXCLUIDO') return false;
    if (filtroStatus !== 'TODAS' && h.status !== filtroStatus) return false;
    if (buscaTexto.trim()) {
      const termo = buscaTexto.toLowerCase();
      const matchTitulo = h.titulo?.toLowerCase().includes(termo);
      const matchCidade = h.cidade?.toLowerCase().includes(termo);
      return matchTitulo || matchCidade;
    }
    return true;
  });

  const totalAtivas = hospedagens.filter((h) => h.status === 'PUBLICADO').length;
  const totalPausadas = hospedagens.filter((h) => h.status === 'PAUSADO').length;

  const abas = [
    { id: 'anuncios', label: `Anúncios (${hospedagens.length})` },
    { id: 'reservas', label: 'Reservas' },
    { id: 'avaliacoes', label: 'Avaliações' },
  ];

  return (
    <View style={styles.tela} testID="screen-minhas-hospedagens">
      <View style={styles.header}>
        <View style={styles.headerLinha}>
          <Text style={styles.titulo}>Minhas hospedagens</Text>

          <View
            style={[
              styles.badgeConexao,
              {
                backgroundColor:
                  origemDados === 'servidor' ? THEME.colors.primaryLight : THEME.colors.warningBg,
              },
            ]}
          >
            <Text
              style={[
                styles.badgeConexaoTexto,
                { color: origemDados === 'servidor' ? THEME.colors.primary : THEME.colors.warning },
              ]}
            >
              {origemDados === 'servidor' ? '● Online (API)' : '⚡ Modo Offline'}
            </Text>
          </View>
        </View>

        <View style={styles.abasLinha}>
          {abas.map((aba) => {
            const ativa = abaAtiva === aba.id;
            return (
              <TouchableOpacity
                key={aba.id}
                onPress={() => setAbaAtiva(aba.id)}
                style={[
                  styles.abaChip,
                  { backgroundColor: ativa ? THEME.colors.textMain : THEME.colors.surfaceHover },
                ]}
              >
                <Text
                  style={[
                    styles.abaChipTexto,
                    { color: ativa ? '#FFFFFF' : THEME.colors.textMain },
                  ]}
                >
                  {aba.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <ScrollView style={styles.conteudo} contentContainerStyle={{ paddingBottom: 110 }}>
        {abaAtiva === 'anuncios' ? (
          <>
            {mensagemSucesso && (
              <View style={styles.feedbackSucesso}>
                <Text style={styles.feedbackSucessoTexto}>{mensagemSucesso}</Text>
              </View>
            )}

            <View style={{ marginBottom: 14 }}>
              <TextInput
                placeholder="Buscar por título ou cidade..."
                placeholderTextColor={THEME.colors.textSubtle}
                value={buscaTexto}
                onChangeText={setBuscaTexto}
                style={styles.inputBusca}
              />

              <View style={styles.filtrosLinha}>
                {[
                  { id: 'TODAS', label: `Todas (${hospedagens.length})` },
                  { id: 'PUBLICADO', label: `Publicadas (${totalAtivas})` },
                  { id: 'PAUSADO', label: `Pausadas (${totalPausadas})` },
                ].map((f) => {
                  const selecionado = filtroStatus === f.id;
                  return (
                    <TouchableOpacity
                      key={f.id}
                      onPress={() => setFiltroStatus(f.id)}
                      style={[
                        styles.filtroChip,
                        {
                          borderColor: selecionado ? THEME.colors.secondary : THEME.colors.border,
                          backgroundColor: selecionado
                            ? THEME.colors.primaryLight
                            : THEME.colors.surface,
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.filtroChipTexto,
                          { color: selecionado ? THEME.colors.secondary : THEME.colors.textMuted },
                        ]}
                      >
                        {f.label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            {carregando ? (
              <View style={styles.carregandoBox}>
                <ActivityIndicator color={THEME.colors.primary} />
                <Text style={styles.carregandoTexto}>Carregando acomodações...</Text>
              </View>
            ) : hospedagensFiltradas.length > 0 ? (
              hospedagensFiltradas.map((hosp) => (
                <HospedagemCard
                  key={hosp.id}
                  hospedagem={hosp}
                  onEditar={() => onEditarHospedagem(hosp)}
                  onGerenciarDatas={() => setHospedagemBloqueio(hosp)}
                  onAlternarStatus={() => handleAlternarStatus(hosp)}
                  onExcluir={() => setHospedagemExclusao(hosp)}
                />
              ))
            ) : (
              <View style={styles.vazioBox}>
                <Text style={styles.vazioIcone}>🏡</Text>
                <Text style={styles.vazioTitulo}>Nenhuma acomodação encontrada</Text>
                <Text style={styles.vazioDescricao}>
                  Cadastre o seu primeiro imóvel para começar a receber reservas.
                </Text>
                <TouchableOpacity onPress={onNovaHospedagem} style={styles.vazioBotao}>
                  <Text style={styles.vazioBotaoTexto}>+ Nova Hospedagem</Text>
                </TouchableOpacity>
              </View>
            )}
          </>
        ) : abaAtiva === 'reservas' ? (
          <View style={styles.cardInformativo}>
            <Text style={styles.vazioIcone}>📅</Text>
            <Text style={styles.vazioTitulo}>Reservas Recebidas</Text>
            <Text style={styles.vazioDescricao}>
              Acompanhe as reservas confirmadas e solicitações dos hóspedes para suas acomodações.
            </Text>
          </View>
        ) : (
          <View style={styles.cardInformativo}>
            <Text style={styles.vazioIcone}>⭐</Text>
            <Text style={styles.vazioTitulo}>Avaliações dos Hóspedes</Text>
            <Text style={styles.vazioDescricao}>
              Feedbacks, notas e comentários deixados por hóspedes que se hospedaram em seus imóveis.
            </Text>
          </View>
        )}
      </ScrollView>

      <TouchableOpacity
        onPress={onNovaHospedagem}
        accessibilityLabel="Cadastrar nova hospedagem"
        testID="fab-nova-hospedagem"
        style={styles.fab}
      >
        <Text style={styles.fabTexto}>+</Text>
      </TouchableOpacity>

      <GerenciarBloqueioModal
        isOpen={Boolean(hospedagemBloqueio)}
        hospedagem={hospedagemBloqueio}
        onClose={() => setHospedagemBloqueio(null)}
        onSucesso={() => {
          setMensagemSucesso('Intervalo de datas bloqueado com sucesso na agenda.');
          setTimeout(() => setMensagemSucesso(null), 3000);
        }}
      />

      <ConfirmarExclusaoModal
        isOpen={Boolean(hospedagemExclusao)}
        hospedagem={hospedagemExclusao}
        onClose={() => setHospedagemExclusao(null)}
        onSucesso={() => {
          setMensagemSucesso('Acomodação desativada com sucesso.');
          setTimeout(() => setMensagemSucesso(null), 3000);
          carregarHospedagens();
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: THEME.colors.background,
  },
  header: {
    backgroundColor: THEME.colors.surface,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.border,
  },
  headerLinha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  titulo: {
    fontSize: 22,
    fontWeight: '700',
    color: THEME.colors.textMain,
  },
  badgeConexao: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: THEME.borderRadius.full,
  },
  badgeConexaoTexto: {
    fontSize: 11,
    fontWeight: '600',
  },
  abasLinha: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 14,
  },
  abaChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: THEME.borderRadius.full,
  },
  abaChipTexto: {
    fontSize: 13,
    fontWeight: '600',
  },
  conteudo: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  feedbackSucesso: {
    backgroundColor: THEME.colors.successBg,
    padding: 10,
    borderRadius: THEME.borderRadius.md,
    marginBottom: 12,
  },
  feedbackSucessoTexto: {
    color: THEME.colors.success,
    fontSize: 13,
    fontWeight: '600',
  },
  inputBusca: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: THEME.borderRadius.lg,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    backgroundColor: THEME.colors.surface,
    fontSize: 14,
    color: THEME.colors.textMain,
    marginBottom: 10,
  },
  filtrosLinha: {
    flexDirection: 'row',
    gap: 6,
  },
  filtroChip: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: THEME.borderRadius.full,
    borderWidth: 1,
  },
  filtroChipTexto: {
    fontSize: 12,
    fontWeight: '600',
  },
  carregandoBox: {
    alignItems: 'center',
    paddingVertical: 40,
    gap: 8,
  },
  carregandoTexto: {
    color: THEME.colors.textMuted,
    fontSize: 14,
  },
  vazioBox: {
    alignItems: 'center',
    paddingVertical: 48,
    paddingHorizontal: 16,
    backgroundColor: THEME.colors.surface,
    borderRadius: THEME.borderRadius.xl,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: THEME.colors.border,
  },
  cardInformativo: {
    alignItems: 'center',
    paddingVertical: 48,
    paddingHorizontal: 16,
    backgroundColor: THEME.colors.surface,
    borderRadius: THEME.borderRadius.xl,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  vazioIcone: {
    fontSize: 36,
    marginBottom: 8,
  },
  vazioTitulo: {
    fontSize: 16,
    fontWeight: '700',
    color: THEME.colors.textMain,
    marginBottom: 6,
    textAlign: 'center',
  },
  vazioDescricao: {
    fontSize: 13,
    color: THEME.colors.textMuted,
    textAlign: 'center',
    marginBottom: 16,
  },
  vazioBotao: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: THEME.borderRadius.lg,
    backgroundColor: THEME.colors.primary,
  },
  vazioBotaoTexto: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 20,
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: THEME.colors.textMain,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    zIndex: 90,
  },
  fabTexto: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '300',
    lineHeight: 32,
  },
});

export default MinhasHospedagensScreen;
