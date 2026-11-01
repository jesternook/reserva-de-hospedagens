---
name: Sistema de Reserva de Hospedagens
description: Design system refinado para a plataforma de reserva e gestão de hospedagens (PUC Minas)
colors:
  primary: "#1e3a8a"
  primary-hover: "#1d4ed8"
  primary-light: "#eff6ff"
  secondary: "#0d9488"
  secondary-hover: "#0f766e"
  bg-app: "#f8fafc"
  surface: "#ffffff"
  surface-hover: "#f1f5f9"
  border: "#e2e8f0"
  border-focus: "#3b82f6"
  text-main: "#0f172a"
  text-muted: "#64748b"
  text-subtle: "#94a3b8"
  success: "#16a34a"
  success-bg: "#dcfce7"
  warning: "#d97706"
  warning-bg: "#fef3c7"
  danger: "#dc2626"
  danger-bg: "#fee2e2"
typography:
  display:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
rounded:
  sm: "0.375rem"
  md: "0.5rem"
  lg: "0.75rem"
  xl: "1rem"
  full: "9999px"
spacing:
  xs: "0.25rem"
  sm: "0.5rem"
  md: "1rem"
  lg: "1.5rem"
  xl: "2rem"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "#ffffff"
    rounded: "{rounded.md}"
    padding: "0.625rem 1.25rem"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
---

## Overview

O Sistema de Reserva de Hospedagens adota uma identidade visual moderna inspirada em ferramentas profissionais de gestão de hospitalidade (ex: Airbnb Pro, Guesty). Foco em extrema clareza operacional, eliminação de ruídos visuais e "AI slop", tipografia legível com números tabulares e ícones monolineares SVG com espessura uniforme (1.75px).

## Colors

- **Primária (`#1E3A8A`)**: Azul institucional profundo para confiança, solidez e ações chave.
- **Acento / Secundária (`#0D9488`)**: Turquesa imobiliário para destacar propriedades e filtros ativos.
- **Superfícies**: Fundo claro e neutro (`#F8FAFC`), cartões brancos puros (`#FFFFFF`) com bordas sutis (`#E2E8F0`).
- **Estados Semânticos**:
  - Publicado / Ativo: Verde esmeralda (`#16A34A` / bg `#DCFCE7`).
  - Pausado / Alerta: Âmbar quente (`#D97706` / bg `#FEF3C7`).
  - Excluído / Perigo: Vermelho carmim (`#DC2626` / bg `#FEE2E2`).

## Typography

Tipografia nativa de alto rendimento (`-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`).
- Títulos (`1.5rem` / `24px`, 700 weight, `-0.02em` tracking).
- Rótulos e Metadados (`0.75rem` / `12px`, 600 weight, `0.05em` letter-spacing em caixas altas).
- Números e Preços: `font-variant-numeric: tabular-nums` para alinhamento uniforme de diárias.

## Layout

- Grid adaptativo com `minmax(320px, 1fr)` para cards de propriedades.
- Modo alternador: visualização em Grade (cards visuais ricos) e visualização em Tabela (alta densidade operacional).
- Toolbar de controles com busca rápida em tempo real, filtros segmentados por status e toggle de visualização.

## Elevation & Depth

- Cartões com elevação sutil `0 1px 2px 0 rgb(0 0 0 / 0.05)`.
- Efeito hover com elevação suave `0 10px 20px -5px rgba(0, 0, 0, 0.08)`.
- Menus suspensos e modais com backdrop-filter e sombreamento focado `0 10px 25px -5px rgba(0, 0, 0, 0.15)`.

## Shapes

- Raios de borda proporcionais: `0.5rem` (8px) para botões e inputs, `1rem` (16px) para cards e modais, e pílulas completas `9999px` para badges de status.

## Components

- **Header do Anfitrião**: Título com badge de anfitrião verificado e botões de ação primária (+ Cadastrar Hospedagem, Bloquear Datas).
- **Cards de Métricas**: Indicadores consolidados de Total de Imóveis, Ativos e Pausados.
- **Abas de Navegação**: Abas com contadores dinâmicos (Minhas Acomodações, Reservas Recebidas, Avaliações).
- **Cards de Hospedagem**: Mídia com aspecto 16:10, status badge translúcido no topo, título, localização com ícone, diária formatada, capacidade e menu suspenso de ações (`...` kebab menu).
- **Tabela Operacional**: Linhas com miniatura, título, localização, diária com números tabulares, status e ações rápidas.

## Do's and Don'ts

### Do
- Usar ícones vetoriais SVG com traço consistente (1.75px stroke).
- Agrupar ações secundárias (bloquear datas, pausar, excluir) dentro do menu suspenso (`...`) para evitar sobrecarregar os cartões.
- Usar `tabular-nums` para valores em reais.
- Fornecer feedback visual instantâneo e estados vazios com orientação clara.

### Don't
- Não utilizar emojis (🏡, 📅, ⭐, ✏️, 👁️, ⏸️, 🗑️) como ícones de interface.
- Não empilhar 5 botões de ação soltos no rodapé dos cartões.
- Não expor termos técnicos de backend ou endpoints HTTP nas mensagens de interface para o usuário.
- Não usar sombras duras sem desfoque ou gradientes em texto.
