# 🏁 Fechamento do Projeto

- **Última Avaliação**: `2026-12-07 09:13`
- **Percentual de Entrega do projeto**: `57%`

## 📝 Síntese do Projeto
A equipe propôs uma plataforma de reservas de hospedagens com API, web e aplicativo móvel. Entregou conta e autenticação, gestão de hospedagens e busca com disponibilidade nas três camadas, além de reservas com controle de concorrência na API. A reserva pelo hóspede não chegou às interfaces, e notificações, relatórios e avaliações não foram implementados. A base técnica é consistente, mas a jornada principal do produto ficou incompleta e o trabalho se concentrou em parte do grupo.

## 📦 Entrega
| Item | Peso | Obtido | Observação |
| :--- | :---: | :---: | :--- |
| Documentação e arquitetura | 15 | 12,75 | Documentos preenchidos; restam linhas-modelo nos quadros e sincronização (`/sync`, SQLite) inexistente no app |
| APIs | 25 | 18,06 | 6,5 de 9 RFs: RF-101 a 106 completos, RF-108 parcial, RF-107 e 109 ausentes |
| Aplicação Web | 20 | 10,00 | 2,5 de 5 RFs: RF-101 e 102; RF-105 parcial (só bloqueio de datas); RF-107 e 108 ausentes |
| Aplicação Móvel | 20 | 6,67 | 2 de 6 RFs: RF-101 e 103; RF-104, 107, 108 e 109 ausentes |
| Vídeo de apresentação | 5 | 5,00 | Link presente |
| Material de apresentação | 5 | 2,50 | Texto e slides bons, com quadro final ainda no modelo |
| `CITATION.cff` | 5 | 0,00 | Modelo sem preenchimento |
| Resumo no `README.md` | 5 | 2,50 | Descrição curta, sem metodologia, resultados e conclusões |

*Cada camada considera os RFs atribuídos a ela em `docs/contexto.md`.*

## ✅ Itens Obrigatórios
| Item | Situação | Motivo |
| :--- | :---: | :--- |
| Vídeo | Atendido | Link em `presentation/README.md` |
| Material de apresentação | Parcial | Quadro de autoavaliação mantém `[Nome do Aluno]`, `username` e instruções do modelo |
| `CITATION.cff` | Não atendido | Título, autores, palavras-chave e repositório vazios; não há resumo |
| Resumo e palavras-chave | Parcial | 77 palavras (mínimo 100) e sem três dos quatro elementos; 5 palavras-chave, dentro do limite |

## 👥 Participação
| Aluno | Nome | E1 | E2 | E3 | E4 | Final |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: |
| 1 | Gabriel Eger | 87% | 96% | 95% | 93% | **93%** |
| 2 | Luanna Gyovana Rodrigues da Silva | 87% | 95% | 90% | 87% | **90%** |
| 3 | Matheus Fernandes da Silva Otoni | 78% | 97% | 0% | 0% | **40%** |
| 4 | Maria Eduarda Borges | 78% | 51% | 72% | 0% | **47%** |
| 5 | Não informado | 0% | 0% | 0% | 0% | **0%** |
| 6 | Nico Rocha da Costa | 83% | 95% | 90% | 98% | **92%** |

_A Etapa 5 (apresentação e revisão da documentação) não computa na participação. Final = Etapas 1 a 4, com pesos 15/25/25/25 (redistribuídos entre as etapas existentes quando não há registro)._

## 💬 Feedback
**Pontos fortes**
- API modular com JWT, controle de reservas concorrentes e testes.
- Conta, gestão e busca integradas no web e no app, com uso de GPS, câmera e cache.
- Slides claros e honestos sobre o que ficou pendente.

**O que melhorar**
- Completar a jornada de reserva nas interfaces antes de ampliar o escopo.
- Finalizar `CITATION.cff`, o resumo do `README.md` e retirar os textos de modelo.
- Distribuir o trabalho entre todos ao longo de todas as etapas.

**Por aluno**
- **Gabriel**: base técnica consistente em API, web e app.
- **Luanna**: entregou a gestão de hospedagens de ponta a ponta.
- **Matheus**: forte na API de reservas, mas sem contribuição a partir da Etapa 3.
- **Maria Eduarda**: contribuição parcial, concentrada em documentação e serviços HTTP, sem entregas no app.
- **Aluno 5**: sem contribuição identificada; o cadastro em `STUDENTS.md` segue vazio.
- **Nico**: presença em todas as etapas, com a busca completa e o fechamento do projeto.
