import React, { useState } from 'react';
import { THEME } from '../constants/theme';
import MinhasHospedagensScreen from '../screens/MinhasHospedagensScreen';
import HospedagemFormScreen from '../screens/HospedagemFormScreen';

export const AppNavigator = () => {
  // Aba inferior ativa: 'explorar' | 'reservas' | 'anuncios' | 'perfil'
  const [tabAtiva, setTabAtiva] = useState('anuncios');

  // Controle de navegação em Stack para o fluxo de gestão de hospedagens
  // telaAtual: 'lista' | 'novo' | 'editar'
  const [telaAtual, setTelaAtual] = useState('lista');
  const [hospedagemSelecionada, setHospedagemSelecionada] = useState(null);

  const irParaNovaHospedagem = () => {
    setHospedagemSelecionada(null);
    setTelaAtual('novo');
  };

  const irParaEditarHospedagem = (hospedagem) => {
    setHospedagemSelecionada(hospedagem);
    setTelaAtual('editar');
  };

  const voltarParaLista = () => {
    setHospedagemSelecionada(null);
    setTelaAtual('lista');
  };

  return (
    <div
      style={{
        maxWidth: 480,
        margin: '0 auto',
        minHeight: '100vh',
        backgroundColor: THEME.colors.background,
        boxShadow: '0 0 24px rgba(0,0,0,0.08)',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Área Central de Conteúdo da Rota / Stack */}
      <div style={{ flex: 1 }}>
        {tabAtiva === 'anuncios' ? (
          telaAtual === 'novo' ? (
            <HospedagemFormScreen onVoltar={voltarParaLista} onSalvo={voltarParaLista} />
          ) : telaAtual === 'editar' ? (
            <HospedagemFormScreen
              hospedagemParaEditar={hospedagemSelecionada}
              onVoltar={voltarParaLista}
              onSalvo={voltarParaLista}
            />
          ) : (
            <MinhasHospedagensScreen
              onNovaHospedagem={irParaNovaHospedagem}
              onEditarHospedagem={irParaEditarHospedagem}
            />
          )
        ) : tabAtiva === 'explorar' ? (
          <div style={{ padding: 24, textAlign: 'center', marginTop: 60 }}>
            <div style={{ fontSize: 44, marginBottom: 12 }}>🏠</div>
            <h2 style={{ fontSize: 20, color: THEME.colors.textMain }}>Explorar Acomodações</h2>
            <p style={{ color: THEME.colors.textMuted }}>Busca pública com geolocalização e filtros.</p>
          </div>
        ) : tabAtiva === 'reservas' ? (
          <div style={{ padding: 24, textAlign: 'center', marginTop: 60 }}>
            <div style={{ fontSize: 44, marginBottom: 12 }}>📅</div>
            <h2 style={{ fontSize: 20, color: THEME.colors.textMain }}>Minhas Reservas</h2>
            <p style={{ color: THEME.colors.textMuted }}>Histórico e acompanhamento de estadias.</p>
          </div>
        ) : (
          <div style={{ padding: 24, textAlign: 'center', marginTop: 60 }}>
            <div style={{ fontSize: 44, marginBottom: 12 }}>👤</div>
            <h2 style={{ fontSize: 20, color: THEME.colors.textMain }}>Meu Perfil</h2>
            <p style={{ color: THEME.colors.textMuted }}>Dados cadastrais, segurança e conta do proprietário.</p>
          </div>
        )}
      </div>

      {/* Bottom Tabs Fixa: Explorar | Reservas | Anúncios | Perfil (Conforme Wireframe gestao-proprietario.png) */}
      <div
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          maxWidth: 480,
          margin: '0 auto',
          height: 64,
          backgroundColor: THEME.colors.surface,
          borderTop: `1px solid ${THEME.colors.border}`,
          display: 'flex',
          justifyContent: 'space-around',
          alignItems: 'center',
          zIndex: 100,
        }}
        data-testid="bottom-tabs-navigation"
      >
        {[
          { id: 'explorar', label: 'Explorar', icon: '🏠' },
          { id: 'reservas', label: 'Reservas', icon: '📅' },
          { id: 'anuncios', label: 'Anúncios', icon: '🏢' },
          { id: 'perfil', label: 'Perfil', icon: '👤' },
        ].map((tab) => {
          const isAtiva = tabAtiva === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                setTabAtiva(tab.id);
                setTelaAtual('lista');
              }}
              style={{
                background: 'none',
                border: 'none',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 2,
                cursor: 'pointer',
                color: isAtiva ? THEME.colors.primary : THEME.colors.textMuted,
                padding: '6px 12px',
              }}
            >
              <span style={{ fontSize: 18 }}>{tab.icon}</span>
              <span style={{ fontSize: 11, fontWeight: isAtiva ? '700' : '500' }}>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default AppNavigator;
