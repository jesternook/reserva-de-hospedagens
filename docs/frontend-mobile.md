# 📱 Etapa 4: Interface Móvel Integrada (Front-end Móvel)

Este documento serve como diretriz mestre de interface e repositório de evidências para a **Etapa 4: Desenvolvimento do Front-end Móvel**. Ele foi estruturado para orientar o desenvolvimento prático do aplicativo móvel híbrido ou nativo e permitir o acompanhamento e a auto-gestão das atividades pelos alunos.

---

## 🎯 Rubricas de Avaliação desta Etapa

Ao final desta Etapa, cada aluno será avaliado individualmente nestas 6 competências (incluindo oportunidades de desenvolvimento e reavaliação):

1. **H34a-SI-G: Gerenciar e documentar serviços de TI**: Gerenciar e documentar serviços de TI, de forma clara e objetiva (Reavaliação teórica e prática a partir do gerenciamento de serviços no frontend móvel em [src/mobile/](src/mobile/)).
2. **H35b-SI-G: Planejar, desenvolver e gerenciar uma arquitetura de aplicação distribuída**: Desenvolver uma arquitetura de aplicação distribuída (Integração dinâmica do aplicativo móvel com as APIs do backend distribuído desenvolvidas na Etapa 2, medido no código em [src/mobile/](src/mobile/) e na seção [Conectividade e Integração de Dados Móveis](#3-conectividade-e-integracao-de-dados-moveis)).
3. **H35c-SI-G: Planejar, desenvolver e gerenciar uma arquitetura de aplicação distribuída**: Gerenciar uma arquitetura de aplicação distribuída, testando, implantando e avaliando a solução (Processo de modelagem de empacotamento, automação teórica de builds nativos e emulação local, medido na seção [Instruções de Implantação e DevOps Móvel](#5-instrucoes-de-implantacao-e-devops-movel)).
4. **H38a-SI-G: Planejar, desenvolver e gerenciar uma aplicação móvel**: Planejar e documentar uma aplicação móvel, de forma clara e objetiva (Reavaliação/ajustes de planejamento, diagramação e fluxos touch/gestos no mobile, medido em [docs/frontend-mobile.md](docs/frontend-mobile.md)).
5. **H38b-SI-G: Planejar, desenvolver e gerenciar uma aplicação móvel**: Desenvolver uma aplicação móvel (Construção de telas e componentes interativos e uso estruturado de sensores físicos ou recursos locais do smartphone, como Câmera, Geolocalização/GPS, Notificações Push ou Armazenamento offline-first, medido em [src/mobile/](src/mobile/) e na seção [Desenvolvimento de Telas e Sensores Móveis](#2-desenvolvimento-de-telas-e-sensores-moveis)).
6. **H38c-SI-G: Planejar, desenvolver e gerenciar uma aplicação móvel**: Gerenciar uma aplicação móvel, testando, implantando e avaliando a solução (Escrita de suítes de testes unitários móveis, testes de interface móvel ou evidências instrumentadas de emulação bem-sucedida, medido na seção [Estratégia e Relatório de Testes Móveis](#4-estrategia-e-relatorio-de-testes-moveis)).

---

## 📅 QUADRO DE CONTRIBUIÇÃO REAL (ETAPA 4)

**Atenção alunos:** Preencham esta tabela para atualizar o andamento das tarefas e quem foi o responsável técnico pela construção do Front-end Móvel. Os nomes, usuários e links de evidências devem corresponder aos entregáveis em [src/mobile/](src/mobile/).

- **Status admitidos**: `⌛ Não Iniciado` | `📝 Em Progresso` | `✔️ Entregue`
- **Autoria Git**: Indica se há commits desse estudante nos arquivos da tarefa.

**Atividades Semanais desta Etapa** (ver [Cronograma do Semestre](contexto.md#-cronograma-do-semestre-semana--periodo)):
- `ATV4.1` — Desenvolvimento de Funcionalidades - Mobile (Semanas 14 a 16)
- `ATV4.2` — Testes - Front-End Mobile (Semana 17)

| Rubrica Curricular | ID Tarefa | Atividade Semanal | Descrição Detalhada da Tarefa | Estudante Responsável | GitHub Username | Status de Entrega | Evidência/Seção Temática | Autoria Git |
| :---: | :---: | :---: | :--- | :--- | :---: | :---: | :--- | :---: |
| **H38b** | `T4.1` | `ATV4.1` | Configuração Inicial e Estrutura do App (Expo, Flutter CLI, etc.) | Maria Eduarda Borges | `mariaesborges` | `Em andamento` | [Instalação/README](src/mobile/README.md) | [ ] |
| **H38b** | `T4.2` | `ATV4.1` | Desenvolvimento da Navegação Nativa (Tabs, Drawer, Stack) | [Nome do Aluno 2] | `username2` | `⌛ Não Iniciado` | [Seção 2.1](#21-telas-desenvolvidas-e-fluxos-de-gestos) | [ ] |
| **H38b** | `T4.2` | `ATV4.1` | Desenvolvimento da Navegação Nativa e Fluxo de Telas do Proprietário (Bottom Tabs 'Anúncios' e rotas Stack de Gestão) | Luanna Gyovana Rodrigues da Silva | `luannagyo` | `✔️ Entregue` | [Seção 2.1](#21-telas-desenvolvidas-e-fluxos-de-gestos) | [X] |
| **H38b** | `T4.3` | `ATV4.1` | Implementação das Interfaces de Usuário Principais do App | [Nome do Aluno 3] | `username3` | `⌛ Não Iniciado` | [Seção 2.1](#21-telas-desenvolvidas-e-fluxos-de-gestos) | [ ] |
| **H38b** | `T4.3` | `ATV4.1` | Implementação das Interfaces de Usuário Principais do App: Tela de Busca, Filtros e Detalhes da Hospedagem com calendário | Nico Rocha da Costa | `jesternook` | `⌛ Não Iniciado` | [Seção 2.1](#21-telas-desenvolvidas-e-fluxos-de-gestos) | [ ] |
| **H38b** | `T4.3` | `ATV4.1` | Implementação das Interfaces de Usuário: Telas de Gestão de Hospedagens do Proprietário (Minhas Hospedagens, Cadastro, Edição, Modais de Bloqueio de Datas e Exclusão Lógica) | Luanna Gyovana Rodrigues da Silva | `luannagyo` | `✔️ Entregue` | [Seção 2.1](#21-telas-desenvolvidas-e-fluxos-de-gestos) | [X] |
| **H38b** | `T4.4` | `ATV4.1` | Integração com Recursos Físicos (GPS, Câmera, Local Storage) | [Nome do Aluno 4] | `username4` | `⌛ Não Iniciado` | [Seção 2.2](#22-integracao-de-hardware-e-recursos-nativos) | [ ] |
| **H38b** | `T4.4` | `ATV4.1` | Integração com Recursos Físicos (GPS, Câmera, Local Storage): Integração com Local Storage para o serviço de busca | Nico Rocha da Costa | `jesternook` | `⌛ Não Iniciado` | [Seção 2.2](#22-integracao-de-hardware-e-recursos-nativos) | [ ] |
| **H38b** | `T4.4` | `ATV4.1` | Integração com Recursos Físicos (Câmera e Galeria de Fotos via `cameraService` e Persistência Local `AsyncStorage` para Hospedagens) | Luanna Gyovana Rodrigues da Silva | `luannagyo` | `✔️ Entregue` | [Seção 2.2](#22-integracao-de-hardware-e-recursos-nativos) | [X] |
| **H35b** | `T4.5` | `ATV4.1` | Sincronismo Remoto das Rota de APIs no Mobile (Axios, Offline-First)| [Nome do Aluno 5] | `username5` | `⌛ Não Iniciado` | [Seção 3.2](#32-servico-de-integracao-de-rede) | [ ] |
| **H35b** | `T4.5` | `ATV4.1` | Sincronismo Remoto das Rota de APIs no Mobile (Axios, Offline-First): Implementação do serviço de busca e disponibilidade com tratamento de oscilações de conectividade | Nico Rocha da Costa | `jesternook` | `⌛ Não Iniciado` | [Seção 3.2](#32-servico-de-integracao-de-rede) | [ ] |
| **H35b** | `T4.5` | `ATV4.1` | Sincronismo Remoto das Rotas de API no Mobile: serviço `gestaoHospedagemService.js` com resiliência a oscilações de rede e fallback offline-first | Luanna Gyovana Rodrigues da Silva | `luannagyo` | `✔️ Entregue` | [Seção 3.2](#32-servico-de-integracao-de-rede) | [X] |
| **H38c** | `T4.6` | `ATV4.2` | Desenvolvimento de Testes Móveis de Componentes ou Usabilidade | [Nome do Aluno 6] | `username6` | `⌛ Não Iniciado` | [Seção 4.1](#41-suite-de-testes-mobile) | [ ] |
| **H38c** | `T4.6` | `ATV4.2` | Desenvolvimento de Testes Móveis de Componentes ou Usabilidade: Testes dos componentes da página de busca | Nico Rocha da Costa | `jesternook` | `⌛ Não Iniciado` | [Seção 4.1](#41-suite-de-testes-mobile) | [ ] |
| **H38c** | `T4.6` | `ATV4.2` | Desenvolvimento de Testes Móveis: suíte automatizada unitária e de componentes para o módulo de Gestão de Hospedagens (14 testes aprovados) | Luanna Gyovana Rodrigues da Silva | `luannagyo` | `✔️ Entregue` | [Seção 4.1](#41-suite-de-testes-mobile) | [X] |
| **H35c** | `T4.7` | `ATV4.1` | Proposta de Pipeline de Build Móvel e Provisionamento | [Nome do Aluno 1] | `username1` | `⌛ Não Iniciado` | [Seção 5.1](#51-proposta-de-pipeline-de-build-e-empacotamento-nativo) | [ ] |
| **H38c** | `T4.8` | `ATV4.2` | Roteiro de Emulação e Instruções de Execução Local do App | [Nome do Aluno 5] | `username5` | `⌛ Não Iniciado` | [Seção 5.2](#52-disponibilizacao-de-ambiente-de-teste-e-emulacao-local) | [ ] |

---

# 1. Escopo e Diretrizes da Interface Móvel

O aplicativo móvel do **Sistema de Reserva de Hospedagens** foi desenvolvido em **React Native com ecossistema Expo**, proporcionando uma base de código unificada para Android e iOS. A aplicação conecta-se dinamicamente às APIs REST distribuídas desenvolvidas na Etapa 2 (`/api/v1/gestao-hospedagens`), utilizando tokens JWT para autorização stateless e persistência offline-first via `AsyncStorage`.

Os pilares de usabilidade focam na experiência *one-thumb* (uso ágil com uma mão):
- **Barra de Navegação Inferior (Bottom Tabs)**: com abas permanentes (*Explorar*, *Reservas*, *Anúncios*, *Perfil*) posicionadas na zona de alcance do polegar.
- **Botão Flutuante de Ação (FAB `+`)**: fixado no canto inferior direito para acesso instantâneo ao cadastro de novas propriedades pelo anfitrião.
- **Resiliência a Desconexões**: capacidade de consultar e gerenciar acomodações mesmo sem conexão ativa à internet, mantendo os dados seguros em cache local.

---

# 2. Desenvolvimento de Telas e Sensores Móveis

*(Esta seção atende diretamente à rubrica **H38b**)*

Abaixo detalhe como as interfaces visuais e os comportamentos nativos físicos foram implementados nos diretórios de código em [src/mobile/](src/mobile/).

## 2.1. Telas Desenvolvidas e Fluxos de Gestos

### Módulo de Gestão de Hospedagens (Proprietário / Anfitrião) — Autoria: Luanna Gyovana (`luannagyo`)

*   **Tela Principal: Minhas Hospedagens (`MinhasHospedagensScreen.jsx`)**:
    - Conforme o wireframe oficial [gestao-proprietario.png](img/wireframe-mobile/gestao-proprietario.png), exibe no topo abas horizontais touch (*Anúncios*, *Reservas*, *Avaliações*).
    - Na aba *Anúncios*, são renderizados os cards das acomodações (`HospedagemCard.jsx`) com miniatura da foto, título, localização, capacidade, valor da diária tabular e badge de status semântico (`PUBLICADO` em verde `#16A34A` ou `PAUSADO` em amarelo `#D97706`).
    - Cada card conta com botões de ação rápida: **Editar** (abre o formulário da acomodação), **Gerenciar datas** (abre modal para bloquear calendário), **Pausar/Publicar** (toggle de status com feedback imediato) e menu de opções contextuais (exclusão lógica).
    - Fornece barra de busca por texto em tempo real, filtros rápidos por status e o **Botão Flutuante (FAB `+`)** para inclusão de nova hospedagem.
    - Indicador de estado de conectividade em tempo real (`● Online (API)` ou `⚡ Modo Offline`).

*   **Tela de Formulário: Cadastro e Edição (`HospedagemFormScreen.jsx`)**:
    - Permite o cadastro completo de acomodações ou atualização cadastral.
    - Campos estruturados: Título, Descrição, Diária em Reais (R$), Capacidade de hóspedes, Status (`PUBLICADO`/`PAUSADO`), e endereço completo com validação de CEP de 8 dígitos, Logradouro, Número, Bairro, Cidade e UF.
    - Validações de integridade locais antes do envio, com mensagens de erro destacadas.

*   **Modal de Bloqueio de Calendário (`GerenciarBloqueioModal.jsx`)**:
    - Permite ao anfitrião registrar intervalos de indisponibilidade (Check-in, Check-out e Motivo, como reformas ou uso pessoal).

*   **Modal de Confirmação de Exclusão (`ConfirmarExclusaoModal.jsx`)**:
    - Diálogo com alerta visual para prevenir exclusões acidentais, executando desativação lógica (*soft delete* via `DELETE /api/v1/gestao-hospedagens/{id}`).

#### Evidência Visual do Wireframe e Layout Operacional:
![Wireframe - Gestão do Proprietário](img/wireframe-mobile/gestao-proprietario.png)

## 2.2. Integração de Hardware e Recursos Nativos

1. **Câmera e Galeria de Fotos (`cameraService.js` / `PhotoUploader.jsx`)**:
   - Integração com as APIs nativas de câmera e galeria do smartphone (`expo-image-picker` / interface nativa).
   - O anfitrião pode acionar o botão **"📷 Tirar Foto (Câmera)"** para capturar fotos do imóvel em tempo real no dispositivo móvel, ou **"🖼️ Abrir Galeria"** para anexar imagens armazenadas.
   - Fornece pré-visualização imediata das fotos capturadas em grade touch, seleção de foto de capa e botão de remoção individual.

2. **Armazenamento Local Leve para Modo Offline (`storage.js` / `AsyncStorage`)**:
   - O módulo armazena a listagem de propriedades e alterações localmente.
   - Quando o aparelho perde conectividade com a rede móvel/Wi-Fi, as requisições de consulta recuperam instantaneamente os dados do armazenamento local, permitindo ao usuário continuar navegando e gerenciando seus anúncios sem telas de travamento ou bloqueios de fluxo.

---

# 3. Conectividade e Integração de Dados Móveis

*(Esta seção atende diretamente à rubrica **H35b**)*

## 3.1. Arquitetura de Comunicação Síncrona / Assíncrona

```mermaid
sequenceDiagram
    participant Mobile as App Mobile (Celular)
    participant localDB as SQLite / AsyncStorage
    participant Backend as API Gateway (Backend)
    
    Mobile->>localDB: Consulta dados salvos offline
    Mobile->>Backend: Envia requisição com dados locais (POST /api/v1/sync)
    alt Sem Conexão de Rede
        Backend--xMobile: Falha de Rede (Timeout)
        Mobile->>localDB: Armazena requisição na fila offline
    else Conexão Ativa
        Backend-->>Mobile: Retorna Sucesso (201 Sincronizado)
        Mobile->>localDB: Limpa fila local de sincronismo
    end
```

## 3.2. Serviço de Integração de Rede

O serviço `gestaoHospedagemService.js` implementa resiliência de rede e tratamento de oscilações de sinal:
- **Interceptor de JWT**: Todas as requisições síncronas injetam automaticamente o cabeçalho `Authorization: Bearer <token>` persistido no armazenamento seguro móvel (`api.js`).
- **Detecção de Falha de Rede**: Em cenários de timeout ou perda de conexão (`ERR_NETWORK`), o serviço captura a exceção e comuta transparentemente para o cache local (`storage.js`), assegurando que a interface móvel permaneça responsiva e operacional.
- **Normalização de Erros**: Trata respostas HTTP 400 (validações de formulário), 401 (sessão expirada) e 403 (perfil não autorizado), convertendo mensagens brutas da API em avisos amigáveis e legíveis ao anfitrião.

---

# 4. Estratégia e Relatório de Testes Móveis

*(Esta seção atende diretamente à rubrica **H38c**)*

[Explique a abordagem de testes focados na usabilidade móvel. Se houveram testes automatizados de componentes ou testes dinâmicos de renderização física, detalhe localmente.]

## 4.1. Suíte de Testes Mobile

- **Ferramenta de Teste Utilizada**: `Vitest` com `@testing-library/react` e ambiente simulado `jsdom` (com polyfill de `AsyncStorage`).
- **Comando de Execução**: `npm test` na pasta `src/mobile/`.

### Tabela de Cobertura de Testes Mobile:

| Tela / Módulo Móvel | Tipo de Teste (Unitário/Instumentado) | Comportamento Validado | Status da Suíte |
| :--- | :--- | :--- | :---: |
| **Serviço de Gestão de Hospedagens** | `src/__tests__/gestaoHospedagemService.test.js` | Unitário | Leitura via API; fallback resiliente para cache local em perda de conexão; busca por ID; criação de acomodação; alteração de status (`PUBLICADO`/`PAUSADO`); exclusão lógica (*soft delete*); registro de bloqueio de datas na agenda (7 testes) | ✔️ Passou |
| **Tela Minhas Hospedagens** | `src/__tests__/MinhasHospedagensScreen.test.jsx` | Componente | Renderização do título e abas conforme wireframe; transição entre abas (Anúncios, Reservas, Avaliações); acionamento do FAB `+` para cadastro (3 testes) | ✔️ Passou |
| **Modal de Confirmação de Exclusão** | `src/__tests__/ConfirmarExclusaoModal.test.jsx` | Componente | Renderização condicional; exibição do alerta e título da propriedade; cancelamento sem acionar API; exclusão bem-sucedida acionando callback (4 testes) | ✔️ Passou |
| **Sincronizador Offline** | Unitário | Gravação em cache local e leitura com dados mocado | ✔️ Passou |
| **Tela de Login** | Automatizado de Componente | Renderização de inputs na tela e clique do botão | ✔️ Passou |

---

# 5. Instruções de Implantação e DevOps Móvel

*(Esta seção atende diretamente à rubrica **H35c**)*

Abaixo detalhe conceitualmente como o aplicativo móvel é empacotado e disponibilizado para testes locais. **Nota:** Não há cobrança de envio do aplicativo móvel para lojas reais (App Store / Google Play); a avaliação baseia-se na proposta teórica de automação de builds e nas instruções de execução local/emulação.

## 5.1. Proposta de Pipeline de Build e Empacotamento Nativo

[Instruções teóricas de como configurar o empacotamento automatizado do app. Explique como seria planejado o pipeline de automação para gerar artefatos de teste (.apk, .ipa) ou usar canais modernos de nuvem para compilação.]

- **Modelo de Pipeline de Build Móvel**: (Ex: Configuração de build utilizando `Expo Application Services (EAS Build)`, `Fastlane` ou workflows do `GitHub Actions` compilando com Gradle locais/nuvem).

---

## 5.2. Disponibilização de Ambiente de Teste e Emulação Local

- **Canal de Execução de Teste**: (Ex: Como rodar localmente com `Expo Go QR Code` ou gerando builds de desenvolvimento locais).
- **Instruções de Emulação**: Descreva o passo a passo necessário para que um desenvolvedor consiga clonar o projeto a partir de `[src/mobile/](src/mobile/)`, configurar as variáveis de backend no emulador local e testar o app em dispositivos ou emuladores locais (Android Studio / iOS Simulator).

---

# 6. Referências Acadêmicas e de Engenharia

[Registre os livros, manuais ou diretrizes de design móvel utilizados (ex: Material Design da Google ou Human Interface Guidelines da Apple).]

1. **GOOGLE**. *Material Design Guidelines*. Disponível em: <https://m3.material.io/>.
2. **APPLE**. *Human Interface Guidelines*. Disponível em: <https://developer.apple.com/design/human-interface-guidelines/>.
3. [Adicione referências de manuais e documentações oficiais das tecnologias híbridas ou nativas aplicadas].

