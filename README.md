# Quatro5 Kanban

Ferramenta de gestão de atividades para times de PMEs, desenvolvida como desafio técnico para a Quatro5.

## Como rodar

### Pré-requisitos
- Node.js 18+
- npm

### Passo a passo

```bash
# 1. Clone o repositório
git clone <url-do-repo>
cd quatro5-kanban

# 2. Instale as dependências
npm install

# 3. Configure o banco de dados
echo 'DATABASE_URL="file:./dev.db"' > .env
npx prisma migrate dev --name init

# 4. Popule com dados de exemplo
npx ts-node prisma/seed.ts

# 5. Rode o projeto
npm run dev
```

Acesse em **http://localhost:3000**

---

## Metodologia escolhida: Kanban

Escolhi Kanban por três razões diretas para o contexto do Ricardo:

1. **Visualização imediata do fluxo** — o board com colunas (Backlog → Em andamento → Em revisão → Concluído) resolve a primeira dor do Ricardo: "nunca sei o que está em andamento de verdade". Com um olhar, ele vê tudo.

2. **WIP (Work in Progress) explícito** — Kanban valoriza limitar o trabalho simultâneo. O dashboard mostra quantas tarefas estão "Em andamento" agora, expondo desequilíbrio de carga antes que alguém reclame.

3. **Sem cerimônia** — ao contrário de Scrum/sprints, Kanban não exige reuniões de planejamento, retrospectivas ou sprints fixos. Para um time de 10 pessoas de PME, menos overhead é melhor.

---

## Indicadores (KPIs) e as decisões que geram

| Indicador | Decisão que o Ricardo toma |
|---|---|
| **Taxa de conclusão** | Se estiver abaixo de 70%, o time está pegando mais trabalho do que consegue entregar — hora de reduzir o backlog ou reforçar o time |
| **Tarefas em atraso** | Lista o que já estourou prazo. Ricardo age antes da reunião de segunda, não descobre depois que o cliente reclamou |
| **Carga por membro** | Identifica quem está sobrecarregado e quem está ocioso — Ricardo redistribui tarefas antes que alguém afogue |
| **WIP atual** | Se passar de 2x o tamanho do time, há trabalho demais em paralelo — sinal para pausar novos itens e terminar o que está aberto |
| **Concluídas no prazo** | Mede a confiabilidade do time nas estimativas — se for baixo, os prazos combinados com clientes não são realistas |

---

## O que foi cortado para caber no prazo

- **Autenticação de usuários** — qualquer membro pode editar qualquer tarefa. Com mais tempo: login por membro com permissões
- **Filtros no board** — filtrar por responsável, prioridade ou prazo. Hoje o board mostra tudo
- **Notificações de prazo** — alertas automáticos quando uma tarefa está próxima de vencer
- **Gráfico de burndown** — evolução das entregas ao longo do tempo
- **Histórico de movimentações** — log de quando cada tarefa mudou de coluna e quem moveu

## O que faria com mais tempo

- Adicionar autenticação com NextAuth
- Filtros e busca no Kanban
- Gráficos de tendência no dashboard (recharts)
- Modo de visualização por membro (swimlanes)
- Integração com Slack para alertas de prazo