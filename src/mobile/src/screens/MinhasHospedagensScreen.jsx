import React, { useState, useEffect } from 'react';
import { THEME } from '../constants/theme';
import gestaoHospedagemService from '../services/gestaoHospedagemService';
import HospedagemCard from '../components/HospedagemCard';
import GerenciarBloqueioModal from '../components/GerenciarBloqueioModal';
import ConfirmarExclusaoModal from '../components/ConfirmarExclusaoModal';

export const MinhasHospedagensScreen = ({ onNovaHospedagem, onEditarHospedagem }) => {
  // Aba ativa: 'anuncios' | 'reservas' | 'avaliacoes' (conforme wireframe)
  const [abaAtiva, setAbaAtiva] = useState('anuncios');

  const [hospedagens, setHospedagens] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [origemDados, setOrigemDados] = useState('servidor');
  const [mensagemSucesso, setMensagemSucesso] = useState(null);

  // Filtros
  const [filtroStatus, setFiltroStatus] = useState('TODAS');
  const [buscaTexto, setBuscaTexto] = useState('');

  // Modais
  const [hospedagemBloqueio, setHospedagemBloqueio] = useState(null);
  const [hospedagemExclusao, setHospedagemExclusao] = useState(null);

  const carregarHospedagens = async () => {
    setCarregando(true);
    try {
      const resultado = await gestaoHospedagemService.listarMinhasPropriedades();
      setHospedagens(resultado.dados || []);
      setOrigemDados(resultado.origem || 'servidor');
    } catch {
      // fallback já tratado no service
    } finally {
      setCarregando(false);
    }
  };

  useEffect(() => {
    carregarHospedagens();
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
      alert(err.message || 'Erro ao alterar status.');
    }
  };

  // Filtragem dos cards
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

  return (
    <div
      style={{
        backgroundColor: THEME.colors.background,
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        paddingBottom: 80, // espaço para navegação inferior
      }}
      data-testid="screen-minhas-hospedagens"
    >
      {/* Header Mobile com Título Principal */}
      <div
        style={{
          backgroundColor: THEME.colors.surface,
          padding: '16px 20px 12px',
          borderBottom: `1px solid ${THEME.colors.border}`,
          position: 'sticky',
          top: 0,
          zIndex: 10,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ margin: 0, fontSize: 22, fontWeight: '700', color: THEME.colors.textMain }}>
            Minhas hospedagens
          </h1>

          {/* Badge de Conectividade / Modo Offline */}
          <span
            style={{
              fontSize: 11,
              fontWeight: '600',
              padding: '3px 8px',
              borderRadius: THEME.borderRadius.full,
              backgroundColor: origemDados === 'servidor' ? THEME.colors.primaryLight : THEME.colors.warningBg,
              color: origemDados === 'servidor' ? THEME.colors.primary : THEME.colors.warning,
            }}
          >
            {origemDados === 'servidor' ? '● Online (API)' : '⚡ Modo Offline'}
          </span>
        </div>

        {/* Abas Superiores do Wireframe: Anúncios | Reservas | Avaliações */}
        <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
          <button
            onClick={() => setAbaAtiva('anuncios')}
            style={{
              padding: '8px 16px',
              borderRadius: THEME.borderRadius.full,
              border: 'none',
              backgroundColor: abaAtiva === 'anuncios' ? THEME.colors.textMain : THEME.colors.surfaceHover,
              color: abaAtiva === 'anuncios' ? '#FFFFFF' : THEME.colors.textMain,
              fontSize: 13,
              fontWeight: '600',
              cursor: 'pointer',
            }}
          >
            Anúncios ({hospedagens.length})
          </button>

          <button
            onClick={() => setAbaAtiva('reservas')}
            style={{
              padding: '8px 16px',
              borderRadius: THEME.borderRadius.full,
              border: 'none',
              backgroundColor: abaAtiva === 'reservas' ? THEME.colors.textMain : THEME.colors.surfaceHover,
              color: abaAtiva === 'reservas' ? '#FFFFFF' : THEME.colors.textMain,
              fontSize: 13,
              fontWeight: '600',
              cursor: 'pointer',
            }}
          >
            Reservas
          </button>

          <button
            onClick={() => setAbaAtiva('avaliacoes')}
            style={{
              padding: '8px 16px',
              borderRadius: THEME.borderRadius.full,
              border: 'none',
              backgroundColor: abaAtiva === 'avaliacoes' ? THEME.colors.textMain : THEME.colors.surfaceHover,
              color: abaAtiva === 'avaliacoes' ? '#FFFFFF' : THEME.colors.textMain,
              fontSize: 13,
              fontWeight: '600',
              cursor: 'pointer',
            }}
          >
            Avaliações
          </button>
        </div>
      </div>

      {/* Conteúdo da Aba */}
      <div style={{ padding: '16px 20px', flex: 1 }}>
        {abaAtiva === 'anuncios' ? (
          <>
            {/* Mensagem de Feedback de Ação */}
            {mensagemSucesso && (
              <div
                style={{
                  backgroundColor: THEME.colors.successBg,
                  color: THEME.colors.success,
                  padding: 10,
                  borderRadius: THEME.borderRadius.md,
                  fontSize: 13,
                  fontWeight: '600',
                  marginBottom: 12,
                }}
              >
                {mensagemSucesso}
              </div>
            )}

            {/* Barra de Busca Rápida e Filtros */}
            <div style={{ marginBottom: 14 }}>
              <input
                type="text"
                placeholder="Buscar por título ou cidade..."
                value={buscaTexto}
                onChange={(e) => setBuscaTexto(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: THEME.borderRadius.lg,
                  border: `1px solid ${THEME.colors.border}`,
                  backgroundColor: THEME.colors.surface,
                  fontSize: 14,
                  boxSizing: 'border-box',
                  marginBottom: 10,
                }}
              />

              <div style={{ display: 'flex', gap: 6 }}>
                {[
                  { id: 'TODAS', label: `Todas (${hospedagens.length})` },
                  { id: 'PUBLICADO', label: `Publicadas (${totalAtivas})` },
                  { id: 'PAUSADO', label: `Pausadas (${totalPausadas})` },
                ].map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setFiltroStatus(f.id)}
                    style={{
                      padding: '5px 12px',
                      borderRadius: THEME.borderRadius.full,
                      border: `1px solid ${filtroStatus === f.id ? THEME.colors.secondary : THEME.colors.border}`,
                      backgroundColor: filtroStatus === f.id ? THEME.colors.primaryLight : THEME.colors.surface,
                      color: filtroStatus === f.id ? THEME.colors.secondary : THEME.colors.textMuted,
                      fontSize: 12,
                      fontWeight: '600',
                      cursor: 'pointer',
                    }}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Listagem de Cards de Hospedagens */}
            {carregando ? (
              <div style={{ textAlign: 'center', padding: '40px 0', color: THEME.colors.textMuted }}>
                Carregando acomodações...
              </div>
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
              <div
                style={{
                  textAlign: 'center',
                  padding: '48px 16px',
                  backgroundColor: THEME.colors.surface,
                  borderRadius: THEME.borderRadius.xl,
                  border: `1px dashed ${THEME.colors.border}`,
                }}
              >
                <div style={{ fontSize: 36, marginBottom: 8 }}>🏡</div>
                <h3 style={{ margin: '0 0 6px', fontSize: 16, color: THEME.colors.textMain }}>
                  Nenhuma acomodação encontrada
                </h3>
                <p style={{ margin: '0 0 16px', fontSize: 13, color: THEME.colors.textMuted }}>
                  Cadastre o seu primeiro imóvel para começar a receber reservas.
                </p>
                <button
                  onClick={onNovaHospedagem}
                  style={{
                    padding: '10px 18px',
                    borderRadius: THEME.borderRadius.lg,
                    backgroundColor: THEME.colors.primary,
                    color: '#FFF',
                    border: 'none',
                    fontWeight: '600',
                    cursor: 'pointer',
                  }}
                >
                  + Nova Hospedagem
                </button>
              </div>
            )}
          </>
        ) : abaAtiva === 'reservas' ? (
          <div
            style={{
              textAlign: 'center',
              padding: '48px 16px',
              backgroundColor: THEME.colors.surface,
              borderRadius: THEME.borderRadius.xl,
              border: `1px solid ${THEME.colors.border}`,
            }}
          >
            <div style={{ fontSize: 36, marginBottom: 8 }}>📅</div>
            <h3 style={{ margin: '0 0 6px', fontSize: 16, color: THEME.colors.textMain }}>
              Reservas Recebidas
            </h3>
            <p style={{ margin: 0, fontSize: 13, color: THEME.colors.textMuted }}>
              Acompanhe as reservas confirmadas e solicitações dos hóspedes para suas acomodações.
            </p>
          </div>
        ) : (
          <div
            style={{
              textAlign: 'center',
              padding: '48px 16px',
              backgroundColor: THEME.colors.surface,
              borderRadius: THEME.borderRadius.xl,
              border: `1px solid ${THEME.colors.border}`,
            }}
          >
            <div style={{ fontSize: 36, marginBottom: 8 }}>⭐</div>
            <h3 style={{ margin: '0 0 6px', fontSize: 16, color: THEME.colors.textMain }}>
              Avaliações dos Hóspedes
            </h3>
            <p style={{ margin: 0, fontSize: 13, color: THEME.colors.textMuted }}>
              Feedbacks, notas e comentários deixados por hóspedes que se hospedaram em seus imóveis.
            </p>
          </div>
        )}
      </div>

      {/* FAB: Botão Flutuante (+) Conforme Wireframe Oficial (FAB: nova hospedagem) */}
      <button
        onClick={onNovaHospedagem}
        title="Cadastrar nova hospedagem"
        aria-label="Cadastrar nova hospedagem"
        data-testid="fab-nova-hospedagem"
        style={{
          position: 'fixed',
          bottom: 84,
          right: 20,
          width: 58,
          height: 58,
          borderRadius: '50%',
          backgroundColor: THEME.colors.textMain, // '#0F172A' tom escuro do wireframe
          color: '#FFFFFF',
          border: 'none',
          boxShadow: '0 6px 16px rgba(15, 23, 42, 0.35)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 28,
          fontWeight: '300',
          cursor: 'pointer',
          zIndex: 90,
        }}
      >
        +
      </button>

      {/* Modais de Bloqueio de Datas e Confirmação de Exclusão */}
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
    </div>
  );
};

export default MinhasHospedagensScreen;
