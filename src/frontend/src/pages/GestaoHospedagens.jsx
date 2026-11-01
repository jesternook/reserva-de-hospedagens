import { useState, useEffect, useCallback, useRef } from 'react'
import {
  listarMinhasPropriedades,
  atualizarHospedagem
} from '../services/gestaoHospedagemService'
import HospedagemFormModal from '../components/HospedagemFormModal'
import GerenciarBloqueioModal from '../components/GerenciarBloqueioModal'
import ConfirmarExclusaoModal from '../components/ConfirmarExclusaoModal'
import DetalhesHospedagemModal from '../components/DetalhesHospedagemModal'
import {
  BuildingIcon,
  CalendarIcon,
  StarIcon,
  PlusIcon,
  EyeIcon,
  EditIcon,
  PauseIcon,
  PlayIcon,
  TrashIcon,
  UsersIcon,
  MapPinIcon,
  GridIcon,
  ListIcon,
  SearchIcon,
  MoreVerticalIcon,
  CheckCircleIcon,
  AlertTriangleIcon,
  XIcon,
  ShieldCheckIcon,
  InboxIcon
} from '../components/Icons'

export default function GestaoHospedagens() {
  const [abaAtiva, setAbaAtiva] = useState('HOSPEDAGENS')
  const [modoVisualizacao, setModoVisualizacao] = useState('GRID') // 'GRID' | 'TABELA'

  const [hospedagens, setHospedagens] = useState([])
  const [loading, setLoading] = useState(true)
  const [erro, setErro] = useState('')
  const [mensagemSucesso, setMensagemSucesso] = useState('')
  const [filtroStatus, setFiltroStatus] = useState('TODOS')
  const [buscaTexto, setBuscaTexto] = useState('')

  // Controle de Menu Suspenso (Dropdown Kebab)
  const [menuAbertoId, setMenuAbertoId] = useState(null)
  const menuRef = useRef(null)

  // Modais de Controle
  const [modalForm, setModalForm] = useState({ open: false, hospedagem: null })
  const [modalDetalhes, setModalDetalhes] = useState({ open: false, hospedagemId: null })
  const [modalBloqueio, setModalBloqueio] = useState({ open: false, hospedagem: null })
  const [modalExclusao, setModalExclusao] = useState({ open: false, hospedagem: null })

  // Fechar dropdown ao clicar fora
  useEffect(() => {
    function handleClickFora(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuAbertoId(null)
      }
    }
    document.addEventListener('mousedown', handleClickFora)
    return () => document.removeEventListener('mousedown', handleClickFora)
  }, [])

  // Carregamento das propriedades
  const carregarPropriedades = useCallback(async () => {
    setLoading(true)
    setErro('')
    try {
      const dados = await listarMinhasPropriedades()
      setHospedagens(Array.isArray(dados) ? dados.filter((h) => h.status !== 'EXCLUIDO') : [])
    } catch (err) {
      setErro(
        err.message ||
          'Não foi possível carregar suas acomodações. Sua sessão pode ter expirado; por favor, tente novamente.'
      )
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    let ativo = true
    if (abaAtiva === 'HOSPEDAGENS') {
      listarMinhasPropriedades()
        .then((dados) => {
          if (!ativo) return
          setHospedagens(Array.isArray(dados) ? dados.filter((h) => h.status !== 'EXCLUIDO') : [])
          setLoading(false)
        })
        .catch((err) => {
          if (!ativo) return
          setErro(
            err.message ||
              'Não foi possível carregar suas acomodações. Sua sessão pode ter expirado; por favor, tente novamente.'
          )
          setLoading(false)
        })
    }
    return () => {
      ativo = false
    }
  }, [abaAtiva])

  const notificarSucesso = (msg) => {
    setMensagemSucesso(msg)
    carregarPropriedades()
    setTimeout(() => setMensagemSucesso(''), 5000)
  }

  // Alternar status (Publicado <-> Pausado)
  const handleToggleStatus = async (hospedagem) => {
    setMenuAbertoId(null)
    const novoStatus = hospedagem.status === 'PUBLICADO' ? 'PAUSADO' : 'PUBLICADO'
    try {
      await atualizarHospedagem(hospedagem.id, {
        titulo: hospedagem.titulo,
        descricao: hospedagem.descricao,
        capacidadeHospedes: hospedagem.capacidadeHospedes,
        precoPorNoite: hospedagem.precoPorNoite,
        status: novoStatus
      })
      notificarSucesso(`Status da acomodação alterado para ${novoStatus.toLowerCase()}!`)
    } catch (err) {
      setErro(err.message || 'Erro ao atualizar status da acomodação.')
    }
  }

  // Contadores para métricas
  const contagemTotal = hospedagens.length
  const contagemPublicadas = hospedagens.filter((h) => h.status === 'PUBLICADO').length
  const contagemPausadas = hospedagens.filter((h) => h.status === 'PAUSADO').length

  // Filtragem local combinada (status + busca por texto)
  const hospedagensFiltradas = hospedagens.filter((h) => {
    const matchStatus = filtroStatus === 'TODOS' || h.status === filtroStatus
    const termo = buscaTexto.toLowerCase().trim()
    const matchTexto =
      !termo ||
      (h.titulo && h.titulo.toLowerCase().includes(termo)) ||
      (h.cidade && h.cidade.toLowerCase().includes(termo)) ||
      (h.estado && h.estado.toLowerCase().includes(termo))
    return matchStatus && matchTexto
  })

  const formatarPreco = (valor) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(valor || 0)
  }

  const imagemPadrao =
    'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=600&q=80'

  return (
    <div className="gestao-hospedagens">
      {/* CABEÇALHO DO PAINEL DO ANFITRIÃO */}
      <header className="host-header">
        <div className="host-header-title-wrap">
          <div className="host-header-badge-row">
            <span className="host-pill-badge">
              <ShieldCheckIcon size={14} /> Anfitrião
            </span>
          </div>
          <h1>Gestão de Hospedagens</h1>
          <p className="host-header-subtitle">
            Gerencie seu portfólio de imóveis, acompanhe disponibilidades na agenda e ajuste valores de diárias.
          </p>
        </div>

        {abaAtiva === 'HOSPEDAGENS' && (
          <div className="host-header-actions">
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => setModalBloqueio({ open: true, hospedagem: null })}
              title="Bloquear período de datas em qualquer acomodação"
            >
              <CalendarIcon size={16} />
              <span>Bloquear Datas na Agenda</span>
            </button>

            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setModalForm({ open: true, hospedagem: null })}
            >
              <PlusIcon size={16} />
              <span>Cadastrar Nova Hospedagem</span>
            </button>
          </div>
        )}
      </header>

      {/* CARDS DE RESUMO OPERACIONAL (MINI-DASHBOARD) */}
      <div className="host-metrics-grid">
        <div className="host-metric-card">
          <div className="host-metric-info">
            <span className="host-metric-label">Total de Imóveis</span>
            <span className="host-metric-value">{contagemTotal}</span>
            <span className="host-metric-subtext">Acomodações no seu portfólio</span>
          </div>
          <div className="host-metric-icon-wrap primary">
            <BuildingIcon size={22} />
          </div>
        </div>

        <div className="host-metric-card">
          <div className="host-metric-info">
            <span className="host-metric-label">Anúncios Ativos</span>
            <span className="host-metric-value">{contagemPublicadas}</span>
            <span className="host-metric-subtext">Disponíveis para reservas</span>
          </div>
          <div className="host-metric-icon-wrap success">
            <CheckCircleIcon size={22} />
          </div>
        </div>

        <div className="host-metric-card">
          <div className="host-metric-info">
            <span className="host-metric-label">Anúncios Pausados</span>
            <span className="host-metric-value">{contagemPausadas}</span>
            <span className="host-metric-subtext">Ocultos temporariamente</span>
          </div>
          <div className="host-metric-icon-wrap warning">
            <PauseIcon size={22} />
          </div>
        </div>
      </div>

      {/* NAVEGAÇÃO POR ABAS */}
      <nav className="host-tabs" aria-label="Abas do painel">
        <button
          type="button"
          className={`host-tab-btn ${abaAtiva === 'HOSPEDAGENS' ? 'active' : ''}`}
          onClick={() => setAbaAtiva('HOSPEDAGENS')}
        >
          <BuildingIcon size={16} />
          <span>Minhas Acomodações</span>
          <span className="host-tab-count">{contagemTotal}</span>
        </button>

        <button
          type="button"
          className={`host-tab-btn ${abaAtiva === 'RESERVAS' ? 'active' : ''}`}
          onClick={() => setAbaAtiva('RESERVAS')}
        >
          <CalendarIcon size={16} />
          <span>Reservas Recebidas</span>
        </button>

        <button
          type="button"
          className={`host-tab-btn ${abaAtiva === 'AVALIACOES' ? 'active' : ''}`}
          onClick={() => setAbaAtiva('AVALIACOES')}
        >
          <StarIcon size={16} />
          <span>Avaliações dos Hóspedes</span>
        </button>
      </nav>

      {/* ALERTAS DE FEEDBACK */}
      {mensagemSucesso && (
        <div className="alert alert-success" role="alert">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <CheckCircleIcon size={18} />
            <span>{mensagemSucesso}</span>
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={() => setMensagemSucesso('')}
            aria-label="Fechar alerta"
          >
            <XIcon size={16} />
          </button>
        </div>
      )}

      {erro && (
        <div className="alert alert-danger" role="alert">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <AlertTriangleIcon size={18} />
            <span>{erro}</span>
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={() => setErro('')}
            aria-label="Fechar alerta"
          >
            <XIcon size={16} />
          </button>
        </div>
      )}

      {/* CONTEÚDO DA ABA 1: MINHAS ACOMODAÇÕES */}
      {abaAtiva === 'HOSPEDAGENS' && (
        <>
          {/* BARRA DE FERRAMENTAS E CONTROLES OPERACIONAIS */}
          <div className="host-toolbar">
            <div className="host-toolbar-left">
              {/* BUSCA POR TEXTO */}
              <div className="host-search-box">
                <SearchIcon size={16} />
                <input
                  type="text"
                  className="host-search-input"
                  placeholder="Buscar por título ou cidade..."
                  value={buscaTexto}
                  onChange={(e) => setBuscaTexto(e.target.value)}
                />
                {buscaTexto && (
                  <button
                    type="button"
                    className="host-search-clear"
                    onClick={() => setBuscaTexto('')}
                    title="Limpar busca"
                    aria-label="Limpar busca"
                  >
                    <XIcon size={14} />
                  </button>
                )}
              </div>

              {/* FILTROS POR SEGMENTO */}
              <div className="host-filter-pills" role="group" aria-label="Filtrar por status">
                <button
                  type="button"
                  className={`host-filter-pill-btn ${filtroStatus === 'TODOS' ? 'active' : ''}`}
                  onClick={() => setFiltroStatus('TODOS')}
                >
                  Todas ({contagemTotal})
                </button>
                <button
                  type="button"
                  className={`host-filter-pill-btn ${filtroStatus === 'PUBLICADO' ? 'active' : ''}`}
                  onClick={() => setFiltroStatus('PUBLICADO')}
                >
                  Publicadas ({contagemPublicadas})
                </button>
                <button
                  type="button"
                  className={`host-filter-pill-btn ${filtroStatus === 'PAUSADO' ? 'active' : ''}`}
                  onClick={() => setFiltroStatus('PAUSADO')}
                >
                  Pausadas ({contagemPausadas})
                </button>
              </div>
            </div>

            {/* ALTERNADOR DE VISÃO (GRADE / TABELA) */}
            <div className="host-view-toggle" role="group" aria-label="Modo de visualização">
              <button
                type="button"
                className={`host-view-toggle-btn ${modoVisualizacao === 'GRID' ? 'active' : ''}`}
                onClick={() => setModoVisualizacao('GRID')}
                title="Visualização em Grade"
                aria-label="Visualização em Grade"
              >
                <GridIcon size={16} />
              </button>
              <button
                type="button"
                className={`host-view-toggle-btn ${modoVisualizacao === 'TABELA' ? 'active' : ''}`}
                onClick={() => setModoVisualizacao('TABELA')}
                title="Visualização em Tabela"
                aria-label="Visualização em Tabela"
              >
                <ListIcon size={16} />
              </button>
            </div>
          </div>

          {/* SKELETON LOADING STATE */}
          {loading && (
            <div className="host-skeleton-grid" aria-busy="true" aria-label="Carregando acomodações">
              {[1, 2, 3].map((n) => (
                <div key={n} className="host-skeleton-card skeleton-shimmer" />
              ))}
            </div>
          )}

          {/* ESTADO VAZIO */}
          {!loading && hospedagensFiltradas.length === 0 && (
            <div className="host-empty-container">
              <div className="host-empty-icon-circle">
                <InboxIcon size={32} />
              </div>
              <h2 className="host-empty-title">Nenhuma acomodação encontrada</h2>
              <p className="host-empty-desc">
                {buscaTexto
                  ? `Nenhuma propriedade corresponde à busca "${buscaTexto}". Tente outros termos ou limpe o campo de busca.`
                  : filtroStatus !== 'TODOS'
                  ? `Você não tem acomodações com o status "${filtroStatus.toLowerCase()}".`
                  : 'Cadastre seu primeiro imóvel para disponibilizar fotos, endereço e calendário aos hóspedes.'}
              </p>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                {buscaTexto || filtroStatus !== 'TODOS' ? (
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => {
                      setBuscaTexto('')
                      setFiltroStatus('TODOS')
                    }}
                  >
                    Limpar Filtros e Busca
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setModalForm({ open: true, hospedagem: null })}
                  >
                    <PlusIcon size={16} />
                    <span>Cadastrar Primeira Hospedagem</span>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* 1. MODO VISUALIZAÇÃO: GRADE (CARDS MODERNOS) */}
          {!loading && hospedagensFiltradas.length > 0 && modoVisualizacao === 'GRID' && (
            <div className="grid-cards" ref={menuRef}>
                  {hospedagensFiltradas.map((hospedagem) => {
                    const fotoExibida =
                      hospedagem.fotoCapa ||
                      hospedagem.fotos?.[0]?.url ||
                      imagemPadrao

                    const isPublicado = hospedagem.status === 'PUBLICADO'
                    const isMenuAberto = menuAbertoId === hospedagem.id

                    return (
                      <article key={hospedagem.id} className="host-property-card">
                        {/* IMAGEM E BADGE DE STATUS */}
                        <div className="host-card-media">
                          <img
                            src={fotoExibida}
                            alt={hospedagem.titulo}
                            className="host-card-image"
                            onError={(e) => {
                              e.target.src = imagemPadrao
                            }}
                          />
                          <div className="host-card-badge-container">
                            <span className={`host-status-badge ${isPublicado ? 'published' : 'paused'}`}>
                              <span className="host-status-dot" />
                              {isPublicado ? 'Publicado' : 'Pausado'}
                            </span>
                          </div>
                        </div>

                        {/* CORPO DO CARD */}
                        <div className="host-card-content">
                          <h2 className="host-card-title">{hospedagem.titulo}</h2>

                          <div className="host-card-location">
                            <MapPinIcon size={14} />
                            <span>
                              {hospedagem.cidade
                                ? `${hospedagem.cidade} - ${hospedagem.estado}`
                                : 'Localização não informada'}
                            </span>
                          </div>

                          {hospedagem.descricao && (
                            <p className="host-card-description">{hospedagem.descricao}</p>
                          )}

                          <div className="host-card-meta">
                            <div className="host-price-tag">
                              <span className="host-price-amount">
                                {formatarPreco(hospedagem.precoPorNoite)}
                              </span>
                              <span className="host-price-period">/ noite</span>
                            </div>

                            <div className="host-capacity-tag">
                              <UsersIcon size={14} />
                              <span>
                                {hospedagem.capacidadeHospedes} hóspede
                                {hospedagem.capacidadeHospedes > 1 ? 's' : ''}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* AÇÕES LIMPAS COM MENU KEBAB */}
                        <div className="host-card-actions">
                          <div style={{ display: 'flex', gap: '0.5rem', flex: 1 }}>
                            <button
                              type="button"
                              className="btn btn-outline btn-sm"
                              style={{ flex: 1 }}
                              onClick={() => setModalForm({ open: true, hospedagem })}
                              title="Editar informações da acomodação"
                            >
                              <EditIcon size={14} />
                              <span>Editar</span>
                            </button>

                            <button
                              type="button"
                              className="btn btn-outline btn-sm"
                              onClick={() => setModalDetalhes({ open: true, hospedagemId: hospedagem.id })}
                              title="Visualizar detalhes completos"
                              aria-label="Ver detalhes"
                            >
                              <EyeIcon size={14} />
                            </button>
                          </div>

                          {/* MENU SUSPENSO DE AÇÕES */}
                          <div className="host-menu-wrap">
                            <button
                              type="button"
                              className={`host-menu-trigger ${isMenuAberto ? 'active' : ''}`}
                              onClick={() =>
                                setMenuAbertoId(isMenuAberto ? null : hospedagem.id)
                              }
                              aria-label="Mais opções"
                              title="Mais opções"
                            >
                              <MoreVerticalIcon size={16} />
                            </button>

                            {isMenuAberto && (
                              <div className="host-dropdown" role="menu">
                                <button
                                  type="button"
                                  className="host-dropdown-item"
                                  role="menuitem"
                                  onClick={() => {
                                    setMenuAbertoId(null)
                                    setModalDetalhes({ open: true, hospedagemId: hospedagem.id })
                                  }}
                                >
                                  <EyeIcon size={14} />
                                  <span>Ver Detalhes</span>
                                </button>

                                <button
                                  type="button"
                                  className="host-dropdown-item"
                                  role="menuitem"
                                  onClick={() => {
                                    setMenuAbertoId(null)
                                    setModalBloqueio({ open: true, hospedagem })
                                  }}
                                >
                                  <CalendarIcon size={14} />
                                  <span>Bloquear Datas</span>
                                </button>

                                <button
                                  type="button"
                                  className="host-dropdown-item"
                                  role="menuitem"
                                  onClick={() => handleToggleStatus(hospedagem)}
                                >
                                  {isPublicado ? (
                                    <>
                                      <PauseIcon size={14} />
                                      <span>Pausar Anúncio</span>
                                    </>
                                  ) : (
                                    <>
                                      <PlayIcon size={14} />
                                      <span>Publicar Anúncio</span>
                                    </>
                                  )}
                                </button>

                                <div className="host-dropdown-divider" />

                                <button
                                  type="button"
                                  className="host-dropdown-item danger"
                                  role="menuitem"
                                  onClick={() => {
                                    setMenuAbertoId(null)
                                    setModalExclusao({ open: true, hospedagem })
                                  }}
                                >
                                  <TrashIcon size={14} />
                                  <span>Excluir Anúncio</span>
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      </article>
                    )
                  })}
                </div>
              )}

          {/* 2. MODO VISUALIZAÇÃO: TABELA OPERACIONAL */}
          {!loading && hospedagensFiltradas.length > 0 && modoVisualizacao === 'TABELA' && (
            <div className="host-table-card" ref={menuRef}>
              <div className="host-table-responsive">
                <table className="host-table">
                  <thead>
                    <tr>
                      <th>Acomodação</th>
                      <th>Localização</th>
                      <th>Diária</th>
                      <th>Capacidade</th>
                      <th>Status</th>
                      <th style={{ textAlign: 'right' }}>Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {hospedagensFiltradas.map((hospedagem) => {
                      const fotoExibida =
                        hospedagem.fotoCapa ||
                        hospedagem.fotos?.[0]?.url ||
                        imagemPadrao
                      const isPublicado = hospedagem.status === 'PUBLICADO'
                      const isMenuAberto = menuAbertoId === hospedagem.id

                      return (
                        <tr key={hospedagem.id}>
                          <td>
                            <div className="host-table-property-cell">
                              <img
                                src={fotoExibida}
                                alt={hospedagem.titulo}
                                className="host-table-thumb"
                                onError={(e) => {
                                  e.target.src = imagemPadrao
                                }}
                              />
                              <div>
                                <div className="host-table-title">{hospedagem.titulo}</div>
                                <div className="host-table-location">
                                  {hospedagem.bairro ? `${hospedagem.bairro}` : 'Acomodação cadastrada'}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--color-text-muted)' }}>
                              <MapPinIcon size={14} />
                              <span>
                                {hospedagem.cidade
                                  ? `${hospedagem.cidade} - ${hospedagem.estado}`
                                  : 'Não informada'}
                              </span>
                            </div>
                          </td>
                          <td>
                            <span className="tabular-nums" style={{ fontWeight: 700, color: 'var(--color-primary)' }}>
                              {formatarPreco(hospedagem.precoPorNoite)}
                            </span>
                          </td>
                          <td>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--color-text-muted)' }}>
                              <UsersIcon size={14} />
                              <span>{hospedagem.capacidadeHospedes} hóspede{hospedagem.capacidadeHospedes > 1 ? 's' : ''}</span>
                            </div>
                          </td>
                          <td>
                            <span className={`host-status-badge ${isPublicado ? 'published' : 'paused'}`}>
                              <span className="host-status-dot" />
                              {isPublicado ? 'Publicado' : 'Pausado'}
                            </span>
                          </td>
                          <td>
                            <div className="host-table-actions">
                              <button
                                type="button"
                                className="btn btn-outline btn-sm"
                                onClick={() => setModalForm({ open: true, hospedagem })}
                                title="Editar acomodação"
                              >
                                <EditIcon size={14} />
                                <span>Editar</span>
                              </button>

                              <button
                                type="button"
                                className="btn btn-outline btn-sm"
                                onClick={() => setModalDetalhes({ open: true, hospedagemId: hospedagem.id })}
                                title="Ver detalhes completos"
                                aria-label="Ver detalhes"
                              >
                                <EyeIcon size={14} />
                              </button>

                              <div className="host-menu-wrap">
                                <button
                                  type="button"
                                  className={`host-menu-trigger ${isMenuAberto ? 'active' : ''}`}
                                  onClick={() =>
                                    setMenuAbertoId(isMenuAberto ? null : hospedagem.id)
                                  }
                                  aria-label="Mais opções"
                                  title="Mais opções"
                                >
                                  <MoreVerticalIcon size={16} />
                                </button>

                                {isMenuAberto && (
                                  <div className="host-dropdown" role="menu">
                                    <button
                                      type="button"
                                      className="host-dropdown-item"
                                      role="menuitem"
                                      onClick={() => {
                                        setMenuAbertoId(null)
                                        setModalBloqueio({ open: true, hospedagem })
                                      }}
                                    >
                                      <CalendarIcon size={14} />
                                      <span>Bloquear Datas</span>
                                    </button>

                                    <button
                                      type="button"
                                      className="host-dropdown-item"
                                      role="menuitem"
                                      onClick={() => handleToggleStatus(hospedagem)}
                                    >
                                      {isPublicado ? (
                                        <>
                                          <PauseIcon size={14} />
                                          <span>Pausar Anúncio</span>
                                        </>
                                      ) : (
                                        <>
                                          <PlayIcon size={14} />
                                          <span>Publicar Anúncio</span>
                                        </>
                                      )}
                                    </button>

                                    <div className="host-dropdown-divider" />

                                    <button
                                      type="button"
                                      className="host-dropdown-item danger"
                                      role="menuitem"
                                      onClick={() => {
                                        setMenuAbertoId(null)
                                        setModalExclusao({ open: true, hospedagem })
                                      }}
                                    >
                                      <TrashIcon size={14} />
                                      <span>Excluir Anúncio</span>
                                    </button>
                                  </div>
                                )}
                              </div>
                            </div>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      )}

      {/* CONTEÚDO DA ABA 2: RESERVAS RECEBIDAS */}
      {abaAtiva === 'RESERVAS' && (
        <div className="card" style={{ padding: '2.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
            <div className="host-metric-icon-wrap primary" style={{ width: 36, height: 36 }}>
              <CalendarIcon size={18} />
            </div>
            <h2 style={{ fontSize: 'var(--font-size-xl)', fontWeight: 700, color: 'var(--color-text-main)' }}>
              Reservas Recebidas
            </h2>
          </div>
          <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--font-size-sm)', marginBottom: '2rem', maxWidth: '640px' }}>
            Acompanhe em tempo real todas as solicitações e confirmações de estadia realizadas pelos hóspedes em suas propriedades.
          </p>

          <div className="host-empty-container" style={{ padding: '3rem 1.5rem' }}>
            <div className="host-empty-icon-circle">
              <CalendarIcon size={28} />
            </div>
            <h3 className="host-empty-title">Central de Reservas Integrada</h3>
            <p className="host-empty-desc">
              Assim que os hóspedes confirmarem reservas nas suas acomodações, você visualizará datas de check-in/check-out, hóspedes responsáveis e faturamento consolidado nesta seção.
            </p>
          </div>
        </div>
      )}

      {/* CONTEÚDO DA ABA 3: AVALIAÇÕES */}
      {abaAtiva === 'AVALIACOES' && (
        <div className="card" style={{ padding: '2.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
            <div className="host-metric-icon-wrap warning" style={{ width: 36, height: 36 }}>
              <StarIcon size={18} />
            </div>
            <h2 style={{ fontSize: 'var(--font-size-xl)', fontWeight: 700, color: 'var(--color-text-main)' }}>
              Avaliações e Reputação
            </h2>
          </div>
          <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--font-size-sm)', marginBottom: '2rem', maxWidth: '640px' }}>
            Notas, comentários e feedbacks deixados pelos hóspedes após a conclusão de estadias no seu imóvel.
          </p>

          <div className="host-empty-container" style={{ padding: '3rem 1.5rem' }}>
            <div className="host-empty-icon-circle" style={{ backgroundColor: 'var(--color-warning-bg)', color: 'var(--color-warning)' }}>
              <StarIcon size={28} />
            </div>
            <h3 className="host-empty-title">Feedbacks dos Hóspedes</h3>
            <p className="host-empty-desc">
              Avaliações de 1 a 5 estrelas e comentários detalhados dos hóspedes serão agrupados aqui para ajudar a aprimorar a qualidade das suas estadias.
            </p>
          </div>
        </div>
      )}

      {/* MODAL 1: CADASTRO E EDIÇÃO DE HOSPEDAGEM */}
      <HospedagemFormModal
        isOpen={modalForm.open}
        hospedagem={modalForm.hospedagem}
        onClose={() => setModalForm({ open: false, hospedagem: null })}
        onSuccess={notificarSucesso}
      />

      {/* MODAL 2: DETALHES COMPLETOS DA HOSPEDAGEM */}
      <DetalhesHospedagemModal
        isOpen={modalDetalhes.open}
        hospedagemId={modalDetalhes.hospedagemId}
        onClose={() => setModalDetalhes({ open: false, hospedagemId: null })}
      />

      {/* MODAL 3: BLOQUEIO MANUAL DE DATAS NA AGENDA */}
      <GerenciarBloqueioModal
        isOpen={modalBloqueio.open}
        hospedagem={modalBloqueio.hospedagem}
        listaHospedagens={hospedagens}
        onClose={() => setModalBloqueio({ open: false, hospedagem: null })}
        onSuccess={notificarSucesso}
      />

      {/* MODAL 4: CONFIRMAÇÃO DE EXCLUSÃO DE HOSPEDAGEM */}
      <ConfirmarExclusaoModal
        isOpen={modalExclusao.open}
        hospedagem={modalExclusao.hospedagem}
        onClose={() => setModalExclusao({ open: false, hospedagem: null })}
        onSuccess={notificarSucesso}
      />
    </div>
  )
}
