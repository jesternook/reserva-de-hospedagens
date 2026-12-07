# 📊 Feedback da Etapa 4: Interface Móvel Integrada

- **Última Avaliação**: `2026-12-07 08:18`

---

## 🌟 Pontos Fortes da Equipe
- App React Native/Expo integrado à API, com autenticação (RF-101), gestão de hospedagens (RF-102) e busca com detalhes (RF-103).
- Uso de recursos do aparelho (câmera, GPS, AsyncStorage) e tratamento de falta de conexão.
- Testes automatizados no módulo móvel e proposta de build documentada, além do exigido.

## ⚠️ Oportunidades de Melhoria
- Reserva (RF-104), notificações (RF-107), histórico (RF-108) e avaliações (RF-109) não foram implementados; RF-105 está parcial (sem cancelamento de reservas).
- Participação concentrada em três integrantes; os demais não têm código no app.
- Documentação e app divergem: quadro com linhas-modelo, sincronização offline descrita mas inexistente e porta padrão da API no app (5000) diferente da do Docker (8080).

---

## 👥 Quadro de Participação da Equipe

| Aluno | Nome | GitHub | Commits | Funcionalidades | % Participação |
| :---: | :--- | :--- | :---: | :--- | :---: |
| 1 | Gabriel Eger | `GabrielEger2` | 6 | F1 Conta; F2 Gestão; F5 Bloqueio | `93%` |
| 2 | Luanna Gyovana Rodrigues da Silva | `luannagyo` | 2 | F2 Gestão; F5 Bloqueio | `87%` |
| 3 | Matheus Fernandes da Silva Otoni | `mfotoni` | 0 | Nenhuma | `0%` |
| 4 | Maria Eduarda Borges | `mariaesborges` | 1 | Nenhuma | `0%` |
| 5 | Não informado | — | 0 | Nenhuma | `0%` |
| 6 | Nico Rocha da Costa | `jesternook` | 5 | F3 Busca; F5 Calendário | `98%` |

*Funcionalidades do app: F1 Conta (RF-101), F2 Gestão de hospedagens (RF-102), F3 Busca e detalhes (RF-103), F4 Reserva (RF-104), F5 Calendário, bloqueio e reservas (RF-105), F6 Notificações (RF-107), F7 Histórico e relatórios (RF-108), F8 Avaliações (RF-109).*

---

## 🔍 Avaliação Individual por Atividades Entregues

### 👤 Aluno 1: Gabriel Eger
- **🧩 Funcionalidades**: F1 Conta; F2 Gestão; F5 Bloqueio (3 de 8)
- **✔️ Entregue**: Autenticação e conta, migração para React Native, testes — `57ddd21`, `1ea1d3b`, `a36ff30`, `1ede441`
- **❌ Pendente/Incompleto**: Documentar telas de conta e registrar tarefas no quadro
- **Parecer**: Implementou o RF-101 e transformou o módulo de gestão em um app React Native de fato. Código concentrado em 21/11 e pouco documentado.

---

### 👤 Aluno 2: Luanna Gyovana Rodrigues da Silva
- **🧩 Funcionalidades**: F2 Gestão; F5 Bloqueio (2 de 8)
- **✔️ Entregue**: Telas e serviço de gestão, testes, documentação — `d8e6ecf`
- **❌ Pendente/Incompleto**: Adaptação nativa feita por colega; sincronização offline e upload de fotos
- **Parecer**: Estruturou o RF-102 com serviço, testes e documentação consistentes, mas a primeira versão ainda não era um app móvel. Código concentrado em 20/11.

---

### 👤 Aluno 3: Matheus Fernandes da Silva Otoni
- **🧩 Funcionalidades**: Nenhuma (0 de 8)
- **✔️ Entregue**: Nada
- **❌ Pendente/Incompleto**: Nenhum código ou documentação móvel
- **Parecer**: Sem participação comprovada no aplicativo móvel, pela segunda etapa de front-end consecutiva. As entregas da Etapa 2 não contam aqui.

---

### 👤 Aluno 4: Maria Eduarda Borges
- **🧩 Funcionalidades**: Nenhuma (0 de 8)
- **✔️ Entregue**: Nada (apenas uma linha do quadro, `d2a4ad4`)
- **❌ Pendente/Incompleto**: T4.1 sem código
- **Parecer**: O único commit da etapa altera uma linha do quadro, o que não constitui entrega. Sem participação comprovada no aplicativo móvel.

---

### 👤 Aluno 5: Não informado
- **🧩 Funcionalidades**: Nenhuma (0 de 8)
- **✔️ Entregue**: Nada
- **❌ Pendente/Incompleto**: Cadastro e qualquer entrega
- **Parecer**: Sem evidência de participação na Etapa 4, como nas etapas anteriores. Regularizar o cadastro ou a composição da equipe.

---

### 👤 Aluno 6: Nico Rocha da Costa
- **🧩 Funcionalidades**: F3 Busca; F5 Calendário (2 de 8)
- **✔️ Entregue**: Busca e detalhes, GPS e cache, testes, DevOps documental — `0a06afe`, `300b735`, `ef796fe`
- **❌ Pendente/Incompleto**: Reserva (RF-104) e ajuste do diagrama de sincronização
- **Parecer**: Entregou o RF-103 completo no app, com recursos nativos, testes e documentação coerente. Presença distribuída entre 09/11 e 28/11.
