# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Proprietários de imóveis e acomodações (anfitriões) que gerenciam seus anúncios de hospedagem, controlam disponibilidade de calendário, definem valores de diárias e acompanham reservas e avaliações. Secundariamente, hóspedes que buscam e reservam acomodações na plataforma.

## Product Purpose

Uma plataforma completa de reserva e gestão de hospedagens distribuída que conecta anfitriões e hóspedes, facilitando o gerenciamento de imóveis, a precificação por noite, o bloqueio programado de datas na agenda e a visualização de reservas e feedbacks.

## Positioning

Sistema unificado e intuitivo para anfitriões independentes que precisam gerenciar múltiplos imóveis com clareza operacional, transparência de status (publicado/pausado), controle ágil de calendário e experiência fluida tanto em desktop quanto em dispositivos móveis.

## Operating Context

- Aplicação web Single Page Application (SPA) desenvolvida com React 19, Vite e React Router DOM.
- Integrada com arquitetura distribuída via Web API REST ASP.NET Core e autenticação JWT Bearer via `localStorage`.
- Contexto de uso: proprietários acessando via navegadores desktop e mobile para gerenciar anúncios com agilidade, sem ruídos técnicos ou interfaces confusas.

## Capabilities and Constraints

- Listagem de propriedades do anfitrião (`GET /api/v1/gestao-hospedagens/minhas-propriedades`).
- Cadastro e edição de imóveis com fotos, endereço e comodidades (`POST /api/v1/gestao-hospedagens`, `PUT /api/v1/gestao-hospedagens/{id}`).
- Detalhamento completo da propriedade (`GET /api/v1/gestao-hospedagens/{id}`).
- Bloqueio manual de intervalos de datas no calendário (`POST /api/v1/gestao-hospedagens/{id}/bloqueios`).
- Pausa/republicação rápida de anúncios (`PUT /api/v1/gestao-hospedagens/{id}`).
- Exclusão lógica com confirmação de segurança (`DELETE /api/v1/gestao-hospedagens/{id}`).
- Modais já existentes integrados: `HospedagemFormModal`, `GerenciarBloqueioModal`, `ConfirmarExclusaoModal`, `DetalhesHospedagemModal`.
- Restrição: manter os contratos de dados e integração com a API existente, eliminando ruídos técnicos expostos na interface.

## Brand Commitments

- Estilo Anfitrião Moderno (inspirado em plataformas profissionais como Airbnb Pro e Guesty).
- Interface profissional sem "AI slop": eliminar emojis como ícones e substituí-los por ícones vetoriais SVG limpos e consistentes.
- Eliminar o excesso de botões crus empilhados nos cards; introduzir menu de ações contextual e ações primárias evidentes.
- Tipografia limpa, hierarquia visual refinada e espaçamentos consistentes.

## Evidence on Hand

- Código funcional em `src/frontend/src/pages/GestaoHospedagens.jsx`.
- Documentação e wireframes em `docs/frontend-web.md` e `docs/img/wireframe-web/`.
- Tokens de design base em `src/frontend/src/index.css`.
- Serviços de API em `src/frontend/src/services/gestaoHospedagemService.js`.

## Product Principles

1. **Clareza Operacional:** Anfitriões devem identificar imediatamente o status e desempenho dos seus imóveis com o mínimo de esforço cognitivo.
2. **Profissionalismo e Elegância:** Ícones SVG nítidos, tipografia balanceada e espaçamentos proporcionais; nenhuma sensação de protótipo amador gerado por IA.
3. **Flexibilidade de Visualização:** Permitir visualização em grade (cards visuais ricos) e em tabela (visão densa e operacional) para atender diferentes momentos de gestão.
4. **Resumo Executivo Rápido:** Indicadores-chave e contadores no topo para visão imediata da operação antes da lista de itens.
5. **Ações Sem Fricção:** Ações contextuais bem agrupadas, reduzindo poluição visual e prevenindo cliques acidentais.

## Accessibility & Inclusion

- Navegação acessível via teclado para abas, botões e menus de ações.
- Rótulos `aria-label` adequados para ações sem texto explícito e botões de controle.
- Alto contraste de cores e feedback claro para todos os estados de carregamento, erro e sucesso.
