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
| **H38b** | `T4.3` | `ATV4.1` | Implementação das Interfaces de Usuário Principais do App: Tela de Busca, Filtros e Detalhes da Hospedagem com calendário | Nico Rocha da Costa | `jesternook` | `✔️ Entregue` | [Seção 2.1](#21-telas-desenvolvidas-e-fluxos-de-gestos) | [X] |
| **H38b** | `T4.3` | `ATV4.1` | Implementação das Interfaces de Usuário: Telas de Gestão de Hospedagens do Proprietário (Minhas Hospedagens, Cadastro, Edição, Modais de Bloqueio de Datas e Exclusão Lógica) | Luanna Gyovana Rodrigues da Silva | `luannagyo` | `✔️ Entregue` | [Seção 2.1](#21-telas-desenvolvidas-e-fluxos-de-gestos) | [X] |
| **H38b** | `T4.4` | `ATV4.1` | Integração com Recursos Físicos (GPS, Câmera, Local Storage) | [Nome do Aluno 4] | `username4` | `⌛ Não Iniciado` | [Seção 2.2](#22-integracao-de-hardware-e-recursos-nativos) | [ ] |
| **H38b** | `T4.4` | `ATV4.1` | Integração com Recursos Físicos (GPS, Câmera, Local Storage): Integração com AsyncStorage e GPS para o serviço de busca | Nico Rocha da Costa | `jesternook` | `✔️ Entregue` | [Seção 2.2](#22-integracao-de-hardware-e-recursos-nativos) | [X] |
| **H38b** | `T4.4` | `ATV4.1` | Integração com Recursos Físicos (Câmera e Galeria de Fotos via `cameraService` e Persistência Local `AsyncStorage` para Hospedagens) | Luanna Gyovana Rodrigues da Silva | `luannagyo` | `✔️ Entregue` | [Seção 2.2](#22-integracao-de-hardware-e-recursos-nativos) | [X] |
| **H35b** | `T4.5` | `ATV4.1` | Sincronismo Remoto das Rota de APIs no Mobile (Axios, Offline-First)| [Nome do Aluno 5] | `username5` | `⌛ Não Iniciado` | [Seção 3.2](#32-servico-de-integracao-de-rede) | [ ] |
| **H35b** | `T4.5` | `ATV4.1` | Sincronismo Remoto das Rota de APIs no Mobile (Axios, Offline-First): Implementação do serviço de busca e disponibilidade com tratamento de erros de conectividade | Nico Rocha da Costa | `jesternook` | `✔️ Entregue` | [Seção 3.2](#32-servico-de-integracao-de-rede) | [X] |
| **H35b** | `T4.5` | `ATV4.1` | Sincronismo Remoto das Rotas de API no Mobile: serviço `gestaoHospedagemService.js` com resiliência a oscilações de rede e fallback offline-first | Luanna Gyovana Rodrigues da Silva | `luannagyo` | `✔️ Entregue` | [Seção 3.2](#32-servico-de-integracao-de-rede) | [X] |
| **H38c** | `T4.6` | `ATV4.2` | Desenvolvimento de Testes Móveis de Componentes ou Usabilidade | [Nome do Aluno 6] | `username6` | `⌛ Não Iniciado` | [Seção 4.1](#41-suite-de-testes-mobile) | [ ] |
| **H38c** | `T4.6` | `ATV4.2` | Desenvolvimento de Testes Móveis de Componentes ou Usabilidade: Testes dos componentes da página de busca e serviço de busca e disponibilidade | Nico Rocha da Costa | `jesternook` | `✔️ Entregue` | [Seção 4.1](#41-suite-de-testes-mobile) | [ ] |
| **H38c** | `T4.6` | `ATV4.2` | Desenvolvimento de Testes Móveis: suíte automatizada unitária e de componentes para o módulo de Gestão de Hospedagens (14 testes aprovados) | Luanna Gyovana Rodrigues da Silva | `luannagyo` | `✔️ Entregue` | [Seção 4.1](#41-suite-de-testes-mobile) | [X] |
| **H35c** | `T4.7` | `ATV4.1` | Proposta de Pipeline de Build Móvel e Provisionamento | Nico Rocha da Costa | `jesternook` | `✔️ Entregue` | [Seção 5.1](#51-proposta-de-pipeline-de-build-e-empacotamento-nativo) | [X] |
| **H38c** | `T4.8` | `ATV4.2` | Roteiro de Emulação e Instruções de Execução Local do App | Nico Rocha da Costa | `jesternook` | `✔️ Entregue` | [Seção 5.2](#52-disponibilizacao-de-ambiente-de-teste-e-emulacao-local) | [X] |

---

# 1. Escopo e Diretrizes da Interface Móvel

O aplicativo móvel do **Sistema de Reserva de Hospedagens** foi desenvolvido em **React Native com ecossistema Expo**, proporcionando uma base de código unificada para Android e iOS. A aplicação conecta-se dinamicamente às APIs REST distribuídas desenvolvidas na Etapa 2 (`/api/v1/gestao-hospedagens`), utilizando tokens JWT para autorização stateless e persistência offline-first via `AsyncStorage`.

Os pilares de usabilidade focam na experiência *one-thumb* (uso ágil com uma mão):
- **Barra de Navegação Inferior (Bottom Tabs)**: com abas permanentes (*Explorar*, *Reservas*, *Anúncios*, *Perfil*) posicionadas na zona de alcance do polegar.
- **Botão Flutuante de Ação (FAB `+`)**: fixado no canto inferior direito para acesso instantâneo ao cadastro de novas propriedades pelo anfitrião.
- **Resiliência a Desconexões**: capacidade de consultar e gerenciar acomodações mesmo sem conexão ativa à internet, mantendo os dados seguros em cache local.

---

# 2. Desenvolvimento de Telas e Sensores Móveis


## 2.1. Telas Desenvolvidas e Fluxos de Gestos

### 2.1.1. Módulo de Gestão de Hospedagens (Proprietário / Anfitrião) — Autoria: Luanna Gyovana (`luannagyo`)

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

### 2.1.2. Módulo de Busca e Detalhes de Hospedagem (Nico Rocha)

O módulo de Busca e Detalhes de Hospedagem contempla a implementação das telas de busca de hospedagens e visualização detalhada de cada hospedagem. As telas foram desenvolvidas reaproveitando os componentes da aplicação frontend web, sendo adaptadas para a aplicação móvel com a utilização de componentes do framework React Native e da biblioteca React Native Paper. A integração com a API backend foi realizada utilizando os serviços HTTP correspondentes.

1. **Tela de Busca de Hospedagens**:
    - A tela de busca permite que os usuários filtrem as hospedagens disponíveis com base em critérios como localização, datas, número de hóspedes e preço. O usuário adiciona os filtros através do painel inferior ao tocar o botão de filtros. A interface consome o endpoint `GET /api/v1/hospedagens` com parâmetros de consulta para aplicar os filtros.
    - Os resultados são exibidos em uma lista de cards em coluna única, cada um mostrando a imagem principal da hospedagem, título, localização e preço por noite.
    - O campo de localização possui autocomplete e o usuário pode utilizar sua localização atual, enquanto os campos de datas utilizam um calendário interativo para seleção de check-in e check-out.
    - A paginação é implementada com scroll infinito para lidar com grandes volumes de resultados, os cards das hospedagem carregam enquanto o usuário rola a tela com o movimento down-up.

![AISelect_20261127_233942_Expo Go.jpg](img/telas-frontmobile/AISelect_20261127_233942_Expo%20Go.jpg)
![AISelect_20261127_234001_Expo Go.jpg](img/telas-frontmobile/AISelect_20261127_234001_Expo%20Go.jpg)
 
####

2. **Tela de Detalhes da Hospedagem**:
   - Ao clicar em um card de hospedagem na tela de busca, os usuários são redirecionados para a tela de detalhes da hospedagem, que consome o endpoint `GET /api/v1/hospedagens/{id}` para obter informações detalhadas.
   - A tela exibe uma galeria de imagens, descrição completa, informações sobre capacidade, local e preço total. O usuário consegue navegar a galeria passando o dedo para o lado nas imagens. 
   - O calendário de disponibilidade é integrado à API para mostrar as datas disponíveis e bloqueadas, permitindo que os usuários selecionem datas válidas para reserva. Caso o usuário tente selecionar um período de datas que contenha datas não disponíveis, ele é impedido, gerando um erro com aviso. O componente de calendário consome o endpoint `GET /api/vi/hospedagens/{id}/disponibilidade`.
   - Um botão de ação permite que os usuários iniciem o processo de reserva (módulo de reserva não desenvolvido). 

![AISelect_20261127_233637_Expo Go.jpg](img/telas-frontmobile/AISelect_20261127_233637_Expo%20Go.jpg)



## 2.2. Integração de Hardware e Recursos Nativos

1. **Câmera e Galeria de Fotos (`cameraService.js` / `PhotoUploader.jsx`)**:
   - Integração com as APIs nativas de câmera e galeria do smartphone (`expo-image-picker` / interface nativa).
   - O anfitrião pode acionar o botão **"📷 Tirar Foto (Câmera)"** para capturar fotos do imóvel em tempo real no dispositivo móvel, ou **"🖼️ Abrir Galeria"** para anexar imagens armazenadas.
   - Fornece pré-visualização imediata das fotos capturadas em grade touch, seleção de foto de capa e botão de remoção individual.

2. **Armazenamento Local Leve Modo Offline (`storage.js` / `AsyncStorage`)**:
   - O módulo armazena a listagem de propriedades e alterações localmente.
   - Quando o aparelho perde conectividade com a rede móvel/Wi-Fi, as requisições de consulta recuperam instantaneamente os dados do armazenamento local, permitindo ao usuário continuar navegando e gerenciando seus anúncios sem telas de travamento ou bloqueios de fluxo.
   - Na busca de hospedagens, a última listagem da primeira página de hospedagens carregadas, hospedagens visualizadas e buscas recentes são armazenadas em cache local via AsyncSorage, ao perder conectividade é exibido as informações salvas.
     
3. **Localização Atual** (`localizacaoService`)
    - O serviço `localizacaoService` utiliza a biblioteca expo-location para obter a localização atual do usuário através do dispositivo e formata o resultado da cidade e estado para integrar ao componente de campo de localização.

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

No módulo de Busca e Detalhes de Hospedagem é utilizado o hook `useConexao`, que faz uso da biblioteca NetInfo para realizar o monitoramento da conectividade do dispositivo através do método fetch e subscriber de evento, e retorna o estado como online ou offline. Nas telas o hook é implementado para tratamento de erros de conexão e exibição de aviso para o usuário. 

No serviço `hospedagemService` é utilizado o método fetch da biblioteca NetInfo para verificar a conectividade antes de realizar chamadas à API, tratativa de erros de conexão e retentativas na execução das chamadas, com adição de timeout.


---

# 4. Estratégia e Relatório de Testes Móveis

A abordagem de testes combina validação visual em dispositivos e emuladores com testes automatizados em camadas, priorizando usabilidade, padronização de interface e resiliência em cenários de conectividade instável.

## 4.1. Suíte de Testes Mobile

- **Ferramenta de Teste Utilizada**: `Jest` (preset `jest-expo`) com `@testing-library/react-native` e mock oficial do `AsyncStorage`.
- **Comando de Execução**: `npx jest` na pasta `src/mobile/`. Para a suíte isolada de latência, utiliza-se`npx jest --testRegex="\.perf\.js$"` (ou `npm run test:perf`).

### Tabela de Cobertura de Testes Mobile:

| Tela / Módulo Móvel | Arquivo de Teste| Tipo de Teste (Unitário/Instumentado) | Comportamento Validado| Status da Suíte |
| :--- | :--- | :--- | :---: | :---: |
| **Serviço de Gestão de Hospedagens** | `src/__tests__/gestaoHospedagemService.test.js` | Unitário | Leitura via API; fallback resiliente para cache local em perda de conexão; busca por ID; criação de acomodação; alteração de status (`PUBLICADO`/`PAUSADO`); exclusão lógica (*soft delete*); registro de bloqueio de datas na agenda (7 testes) | ✔️ Passou |
| **Tela Minhas Hospedagens** | `src/__tests__/MinhasHospedagensScreen.test.jsx` | Componente | Renderização do título e abas conforme wireframe; transição entre abas (Anúncios, Reservas, Avaliações); acionamento do FAB `+` para cadastro (3 testes) | ✔️ Passou |
| **Modal de Confirmação de Exclusão** | `src/__tests__/ConfirmarExclusaoModal.test.jsx` | Componente | Renderização condicional; exibição do alerta e título da propriedade; cancelamento sem acionar API; exclusão bem-sucedida acionando callback (4 testes) | ✔️ Passou |
| **Sincronizador Offline** | `src/__tests__/sessao.test.js`|  Unitário |Gravação em cache local e leitura com dados mocado |✔️ Passou |
| **Tela de Login** | `src/__tests__/LoginScreen.test.jsx`|  Automatizado de Componente|Renderização de inputs na tela e clique do botão |✔️ Passou |
| **Validação de Filtros de Hospedagem** | `src/__tests__/validacaoFiltrosHospedagem.test.js`|  Unitário|Aceitação de filtros opcionais vazios assumindo 1 hóspede por padrão; bloqueio de check-in anterior à data atual, check-out igual ou anterior ao check-in e preço mínimo maior que o máximo (2 testes) |✔️ Passou |
| **Serviço de Busca de Hospedagens** | `src/__tests__/hospedagemService.test.js`|  Unitário / Integração| Remoção de parâmetros vazios antes da chamada `GET /hospedagens` e gravação da primeira página no `buscaStorage`; retorno de dados do cache local com aviso offline quando desconectado (2 testes) |✔️ Passou |
| **Calendário de Disponibilidade**| `src/__tests__/CalendarioDisponibilidade.test.jsx`| Componente| Bloqueio de datas de períodos indisponíveis no componente `DatePickerModal`, liberando o dia de check-out; exibição de mensagens de erro relacionados à disponibilidade retornadas pela API (2 testes)|✔️ Passou|
| **Tela Inicial de Busca (HomeScrceen)**| `src/__tests__/HomeScreen.test.jsx`| Componente| Renderização dos cards de hospedagens e navegação para a tela `HospedagemDetalhes` com os params`hospedagemId` e `periodoSelecionado`; exibição do banner de modo offline sem conexão (2 testes)|✔️ Passou|
| **Latência da Busca de Hospedagens**| `src/__tests__/hospedagemBuscaLatencia.perf.js`| Desempenho / Integração| Medição de tempo de resposta da busca inicial sem filtros, busca com filtros combinados e leitura de cache offline contra o endpoint `http://localhost:8080/api/v1/hospedagens` (3 testes)|✔️ Passou|

### Validação de Tempo de Resposta (Latência da Busca)

Para garantir uma navegação fluída na tela inicial (`HomeScreen`), cenários de consulta foram submetidos a limites máximos de tempo de resposta (de acordo com o nível de serviço definido), em ambiente local  integrado aos contêineres Docker da API e do banco de dados. Por serem medições executadas em rede local, os valores refletem o custo de processamento da camada de serviço do aplicativo, serialização JSON, consulta ao banco de dados e leitura/escrita em cache sem variações que se encontra em ambientes de produção e latência de operadoras móveis. 

#### A. Testes de Latência na Camada de Serviço (`hospedagemService`)

| Cenário Avaliado | Alvo / Camada | Critério de Serviço (SLA) | Tempo medido | Resultado |
| :---  | :---  | :---  | :---  |:---  |
| **Busca Inicial sem filtros** | `GET /api/v1/hospedagens` + gravação em cache | < 500 ms| 58,00 ms|✔️ Aprovado |
| **Busca com filtros combinados** | `GET /api/v1/hospedagens` | < 500 ms| 11,00 ms|✔️ Aprovado|
| **Recuperação da listagem em modo offline** | Leitura local via `AsyncStorage` (`buscaStorage`) | < 100 ms| < 1,00 ms|✔️ Aprovado|

(Observação: A primeira consulta registra 58,00 ms devido ao aquecimento inicial da conexão HTTP e do pool de conexões do backend, estabilizando em 11,00 ms na consulta filtrada subsequente.)

#### B. Teste de Carga e Concorrência do Endpoint (`autocannon`)

Para avaliar o comportamente do endpoint de busca sob vários acessos simultâneos de dispositivos móveis, foi executado, através da ferramenta CLI autocannon, um teste de estresse com 10 conexões concorrentes durante 10 segundos, na rota `GET http://localhost:8080/api/v1/hospedagens?capacidadeHospedes=2`, totalizando 11.000 requisições processadas.

![Captura de tela 2026-11-27 203527.png](img/Captura%20de%20tela%202026-11-27%20203527.png) 

Os resultados demonstram que, mesmo sob 10 requisições simultâneas sustentadas, 99% das respostas foram entregues em até 27 ms (com latência média de 8,27 ms e desvio padrão de 4,57 ms), se mantendo abaixo do teto de 500 ms estabelecido. 

---

# 5. Instruções de Implantação e DevOps Móvel


## 5.1. Proposta de Pipeline de Build e Empacotamento Nativo


A proposta de arquitetura de DevOps móvel segue a abordagem adotada nas camadas web e backend do projeto, integrando GitHub Actions para integração contínua (CI), e para entrega contínua e empacotamento da aplicação móvel (CD) o Expo Application Services - EAS Build, implementados nos arquivos `.github/workflows/mobile-ci.yml` e `src/mobile/eas.json`.

O pipeline automatizado divide-se em duas etapas encadeadas: 

1. **Etapa de Inegração Contínua - `testes-mobile` no Github Actions**:
  - **Gatilho**: Executado automaticamente em eventos de `push` ou `pull_request` direcionados à branch main sempre que houver modificações em `src/mobile/**` ou no próprio arquivo de workflow.
  - **Execução**: Fornece um runner Linux com Node.js 20 e cache de dependências npm, instala os pacotes via `npm ci` e executa a suíte automatizada com `npx jest --ci`. 

2. **Etapa de Empacotamento - `build-preview` via EAS Build**:
  - **Gatilho**: Executa somente após a aprovação da etapa `testes-mobile` na branch main e com a presença da credencial `EXPO_TOKEN` configurada nos segredos do repositório. No ambiente atual do repositório essa etapa é ignorada pela esteira devido a ausência da credencial. 
  - **Perfis de Compilação**:
    - `development`: Configurado para compilação de clientes de desenvolvimento com módulos nativos customizados.
    - `preview`: Configurado para distribuição interna e tipo de build apk para android. Sendo acionado, gera pacotes `.apk` assinados prontos para instalação direta em dispositivos de teste sem necessidade de publicação na Google Play Store, e pacotes `.ipa` para iOS.
    - `production`: Configurado para incremento automático de versão e geração de pacotes otimizados destinados às lojas oficiais.

---

## 5.2. Disponibilização de Ambiente de Teste e Emulação Local

Para realização de testes da aplicação móvel em ambiente local, se encontra disponíveis os seguintes meios:

- **Expo Go**: Aplicativo utilizado para validação em dispositivo físico. Executa o bundle JavaScript diretamente em smartphones Android e iOS conectados à mesma rede local por meio de leitura de QR Code. 
- **Emuladores Nativos (Android Studio /iOS Simulator)**: Permite validar layouts responsivos e permissões de sistema (GPS e rede) localmente por meio dos comandos `npx expo run: android` ou `npx expo run: ios`.

### Instruções para Execução e Emulação Local:

 1. ##### **Iniciar a infraestrutura de Backend e Banco de Dados via Docker**:

Na raiz do repositório clonado, suba os contêineres da base de dados e da API:

####
    docker compose up -d db api
####

 2. ##### **Acessar o diretório da aplicação móvel e instalar as dependências**:

####
    cd src/mobile
    npm install
####

3. ##### **Configurar o endereço da API conforme o ambiente de execução**:

Como o emulador ou aparelho físico possui interfade de rede isolada do localhost da máquina hospedeira, é necessário ajustar a URL base da API em `src/mobile/src/services/api.js`(ou via variável `EXPO_PUBLIC_API_URL` em arquivo .env) de acordo com o alvo:
  - **Emulador Android**: [http://10.0.2.2:8080/api/v1](http://10.0.2.2:8080/api/v1)
  - **Simulador iOS**: http://localhost:8080/api/v1
  - **Dispositivo Físico (Expo Go na mesma rede Wi-Fi)**: [http://192.168.](http://192.168.)x.x:8080/api/v1 (utiliza o endereço IPv4 local da máquina que hospeda o Docker)

4. ##### **Iniciar o servidor de desenvolvimento Expo**:

####
    npx expo start
####

5. ##### **Abrir no emulador ou dispositivo**:
  - Pressione `a` no terminal para abrir o aplicativo no Android Virtual Device ativo no Android Studio.
  - Pressione `i` no terminal (em ambiente macOS) para abrir o iOS Simulator.
  - Escaneie o QR Code exibido no terminal utilizando o aplicativo Expo Go em um dispositivo físico.


---

# 6. Referências Acadêmicas e de Engenharia

1. **GOOGLE**. *Material Design Guidelines*. Disponível em: <https://m3.material.io/>.
2. **APPLE**. *Human Interface Guidelines*. Disponível em: <https://developer.apple.com/design/human-interface-guidelines/>. 
3. **META PLATFORMS**. *React Native Documentation: Core Components, APIs and Architecture*. Meta Open Source. Disponível em: https://reactnative.dev/docs
4. **EXPO**. *Expo Documentation & EAS Build Reference (eas.json and CI/CD Workflows*). Expo. Disponível em: https://docs.expo.dev/
5. **CALLSTACK**. *React Native Paper: Material Design Components for React Native*. Callstack Engineers. Disponível em: https://oss.callstack.com/react-native-paper
6. **WEB-RIDGE**. *React Native Paper Dates: Material Design 3 date & time pickers for React Native*. Richard Lindhout. Disponível em: https://github.com/web-ridge/react-native-paper-dates
7. **OPENJS FOUNDATION**. *Jest Documentation: Testing React Native Apps & CLI Options*. OpenJS Foundation. Disponível em: https://jestjs.io/docs/getting-started
8. **TESTING LIBRARY**. *React Native Testing Library Documentation*. Testing Library Community. Disponível em: https://oss.callstack.com/react-native-testing-library
9. **GITHUB**. *GitHub Actions Documentation: Workflow Syntax and Continuous Integration*. GitHub Docs. Disponível em: https://docs.github.com/pt/actions/reference/workflows-and-actions/workflow-syntax
10. **NEKTOS**. *act — Run GitHub Actions Locally Using Docker*. Disponível em: https://nektosact.com/usage/schema.html.
11. **NETINFO**. *React Native Network Info API for Android & iOS*. Mike Hardy. Disponível em: https://github.com/react-native-netinfo/react-native-netinfo

