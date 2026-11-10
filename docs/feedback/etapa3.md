# 📊 Feedback da Etapa 3: Interface Web Responsiva

- **Última Avaliação**: `2026-11-10`

---

## 🌟 Pontos Fortes da Equipe
- Front-end React/Vite funcional em `src/frontend/`, cobrindo autenticação/conta (RF-101), gestão de hospedagens (RF-102) e busca/detalhes (RF-103), integrado à API da Etapa 2.
- Boa suíte de testes automatizados (Vitest + Testing Library) em telas, serviços e componentes, além de Docker/Nginx e CI documentados.
- `docs/frontend-web.md` preenchido e coerente com as telas implementadas, com screenshots.

## ⚠️ Oportunidades de Melhoria
- Fluxo de reserva pelo hóspede (RF-104) e cancelamento de reservas (restante de RF-105) não têm tela; `reservaService.js` não é consumido por nenhuma página.
- Participação desequilibrada: dois integrantes sem nenhuma contribuição de front-end (Aluno 3 e Aluno 5) e linhas do quadro ainda com placeholders (T3.3, T3.6, T3.8).
- Entregas concentradas em commits grandes nas duas últimas semanas (28/10, 01/11 e 02/11); distribuir o trabalho e usar commits menores.

---

## 👥 Quadro de Participação da Equipe

| Aluno | Nome | GitHub | Commits | Funcionalidades | % Participação |
| :---: | :--- | :--- | :---: | :--- | :---: |
| 1 | Gabriel Eger | `GabrielEger2` | 6 | F1 Autenticação/Conta, F6 Base do cliente | `95%` |
| 2 | Luanna Gyovana Rodrigues da Silva | `luannagyo` | 2 | F2 Gestão de hospedagens, F4 Bloqueio (parcial), F6 | `90%` |
| 3 | Matheus Fernandes da Silva Otoni | `mfotoni` | 0 | Nenhuma | `0%` |
| 4 | Maria Eduarda Borges | `mariaesborges` | 7 | F6 Serviços HTTP, F5 (apenas serviço) | `72%` |
| 5 | Não informado (placeholder) | — | 0 | Nenhuma | `0%` |
| 6 | Nico Rocha da Costa | `jesternook` | 3 | F3 Busca/Detalhes, F4 Calendário (parcial), F6 | `90%` |

*Total de 6 funcionalidades do front-end web: F1 Autenticação/Conta (RF-101), F2 Gestão de hospedagens (RF-102), F3 Busca e detalhes (RF-103), F4 Calendário/bloqueios (RF-105), F5 Reserva pelo hóspede (RF-104, não implementada), F6 Base do cliente e serviços HTTP. Commits contados desde 05/10, como contexto.*

---

## 🔍 Avaliação Individual por Atividades Entregues

### 👤 Aluno 1: Gabriel Eger
- **🧩 Funcionalidades**: F1 Autenticação/Conta (RF-101), F6 Base do cliente (2 de 6)
- **✔️ Entregue**: Login, Cadastro, Minha conta, sessão, rotas privadas, interceptor, Docker/Nginx, CI e 57 testes — `ab2e89d`, `48a0113`, `65037d7`, `a711709`
- **❌ Pendente/Incompleto**: nada relevante; evitar commits muito grandes.
- **Parecer**: Autor do núcleo do front-end com código e testes consistentes, em duas datas distintas.

---

### 👤 Aluno 2: Luanna Gyovana Rodrigues da Silva
- **🧩 Funcionalidades**: F2 Gestão de hospedagens (RF-102), F4 Bloqueio de datas (parcial), F6 (2 de 6)
- **✔️ Entregue**: página de gestão, modais, serviço de gestão, design system e 23 testes — `345983f`, `11cd89b`
- **❌ Pendente/Incompleto**: cancelamento de reservas na interface; entrega concentrada em um único dia.
- **Parecer**: RF-102 completo e bem testado; participação alta, porém concentrada em 01/11.

---

### 👤 Aluno 3: Matheus Fernandes da Silva Otoni
- **🧩 Funcionalidades**: nenhuma (0 de 6)
- **✔️ Entregue**: nada nesta etapa.
- **❌ Pendente/Incompleto**: sem commits em `src/frontend/` ou em `docs/frontend-web.md`; linha T3.3 (Home, Cadastro, Dashboards) segue sem autoria; função de `STUDENTS.md` ainda com texto-modelo.
- **Parecer**: Sem contribuição de front-end comprovada, apesar da função declarada; assuma e entregue uma tarefa (ex.: RF-104) na próxima rodada.

---

### 👤 Aluno 4: Maria Eduarda Borges
- **🧩 Funcionalidades**: F6 Serviços HTTP, F5 (somente `reservaService.js`) (1 de 6, com parcial)
- **✔️ Entregue**: camada Axios de consumo da API — `33c7826`; setup Vite (scaffolding) — `29d7fa0`
- **❌ Pendente/Incompleto**: nenhuma tela ou componente de sua autoria; serviço de reservas sem uso em tela.
- **Parecer**: Camada de serviços útil e presença distribuída entre 05/10 e 01/11, mas sem telas; avance para a interface de reserva.

---

### 👤 Aluno 5: Não informado
- **🧩 Funcionalidades**: nenhuma (0 de 6)
- **✔️ Entregue**: nada.
- **❌ Pendente/Incompleto**: cadastro em `STUDENTS.md` ainda com placeholders; linhas T3.6 e T3.8 sem autoria; nenhum commit identificado.
- **Parecer**: Sem evidência de participação em três etapas consecutivas; regularizar cadastro ou composição da equipe.

---

### 👤 Aluno 6: Nico Rocha da Costa
- **🧩 Funcionalidades**: F3 Busca/Detalhes (RF-103), F4 Calendário (parcial), F6 (2 de 6)
- **✔️ Entregue**: busca com filtros e paginação, detalhes com galeria, calendário de disponibilidade, hooks, serviço e testes — `af4bfa2`; quadro de doc — `6a3b8cb`
- **❌ Pendente/Incompleto**: fluxo de reserva a partir dos detalhes (RF-104); código concentrado em um commit de 02/11.
- **Parecer**: RF-103 completo com testes e boa integração à API; participação alta, com código na última semana.
