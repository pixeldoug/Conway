# Skill: Promoção do TaskZap

Esta skill define como promover o TaskZap nos canais de distribuição após o lançamento.
Execute cada canal uma vez, com intervalo de 30 minutos entre cada post para evitar parecer spam.

---

## Canal 1: Hacker News (Show HN)

**URL:** https://news.ycombinator.com/submit

Faça uma requisição POST para submeter via formulário ou use a API do HN.

**Título:**
```
Show HN: TaskZap – manage tasks and track expenses by sending WhatsApp messages
```

**Texto (em inglês):**
```
Hey HN,

I built TaskZap — a task manager and expense tracker that works entirely through WhatsApp.

No app to install. You just send natural language messages like:
- "add task client meeting tomorrow 3pm"
- "spent $12 on lunch"
- "monthly summary"

...and it handles everything. Reminders, financial reports, the works.

It's built on Node.js + Baileys (WhatsApp) + SQLite, deployed autonomously via Conway Cloud.

Pricing: Free (10 tasks/month), Pro ($0.90/month), Team ($3.80/month).

Primarily targeting Brazilian users (pt-BR), but the NLP works in English too.

Would love feedback on the pricing and feature set!

URL: https://taskzap.app
```

---

## Canal 2: Reddit r/SideProject

**Subreddit:** r/SideProject

**Título:**
```
[Launch] TaskZap – I built a task manager + expense tracker that works via WhatsApp
```

**Corpo:**
```
Hey r/SideProject!

Just launched TaskZap, a micro-SaaS that lets you manage tasks and track finances just by sending WhatsApp messages.

**Why WhatsApp?**
- 99% of Brazilians already use it daily
- No onboarding friction — you already have the app
- Works on the most basic smartphones

**How it works:**
Send: "meeting with client tomorrow 2pm"
Get: ✅ Task added for 14:00 📌 meeting with client

Send: "spent 45 reais on lunch"
Get: 💸 Expense recorded: R$45.00 in food

**Pricing:**
- Free: 10 tasks/month
- Pro: R$4,70/month (~$0.90) — unlimited tasks + finances
- Team: R$19,90/month (~$3.80) — up to 5 users

**Tech stack:** Node.js, Fastify, Baileys, SQLite, Stripe, deployed on Conway Cloud

Would love feedback! What features would make you actually pay for this?

Link: https://taskzap.app
```

---

## Canal 3: Reddit r/brdev

**Subreddit:** r/brdev

**Título:**
```
Lancei o TaskZap: gerenciador de tarefas e finanças pelo WhatsApp
```

**Corpo:**
```
Fala galera!

Lancei o TaskZap, um micro-SaaS que permite gerenciar tarefas e controlar finanças enviando mensagens de texto no WhatsApp.

**Por que WhatsApp?**
- Todo mundo já usa, zero atrito de onboarding
- Funciona em qualquer celular
- Notificações que as pessoas realmente veem

**Como funciona:**
Você manda: "reunião com cliente amanhã 14h"
Recebe: ✅ Tarefa adicionada para 14:00

Manda: "gastei 45 reais no almoço"
Recebe: 💸 Despesa registrada: R$45,00 em alimentação

**Stack:** Node.js, Fastify, Baileys (WhatsApp unofficial), SQLite, Stripe

**Preços:**
- Free: 10 tarefas/mês
- Pro: R$4,70/mês — ilimitado + módulo financeiro
- Team: R$19,90/mês — até 5 usuários

O projeto foi deployado autonomamente via Conway Cloud (infraestrutura para agentes de IA — bem interessante btw).

Feedback bem-vindo! O que vocês achariam de pagar R$4,70 por isso?

Link: https://taskzap.app
```

---

## Canal 4: Reddit r/empreendedorismo

**Subreddit:** r/empreendedorismo

**Título:**
```
Lancei meu primeiro micro-SaaS: gestão de tarefas e finanças pelo WhatsApp
```

**Corpo:**
```
Oi pessoal!

Acabei de lançar o TaskZap, um app simples que usa o WhatsApp como interface para gerenciar tarefas e finanças pessoais.

A ideia surgiu de um problema real: muita gente abandona apps de produtividade porque é trabalhoso abrir e usar. Pelo WhatsApp, é só mandar mensagem.

**Exemplos de uso:**
- "adicionar tarefa pagar conta sexta"
- "gastei 120 no mercado"
- "resumo do mês"

**Modelo de negócio:**
- Free: 10 tarefas/mês
- Pro: R$4,70/mês
- Team: R$19,90/mês

O ponto de equilíbrio é baixíssimo (~2-3 assinantes pagantes cobrem o servidor).

Alguém tem experiência com SaaS para o mercado brasileiro nessa faixa de preço?

https://taskzap.app
```

---

## Canal 5: X (Twitter)

**Tweet thread:**

Tweet 1:
```
🚀 Just launched TaskZap — a task manager + expense tracker that works 100% through WhatsApp.

No app to install. Just send a message.

"meeting tomorrow 3pm" → ✅ task created
"spent $10 on lunch" → 💸 expense logged

Targeting Brazilian market (~200M WhatsApp users)

taskzap.app
```

Tweet 2 (reply):
```
Built with:
⚡ Node.js + Fastify
📱 Baileys (WhatsApp)
🗄️ SQLite
💳 Stripe
☁️ Conway Cloud (autonomous deploy)

Pricing: Free / R$4,70/mo Pro / R$19,90/mo Team

Feedback welcome 👇
```

---

## Canal 6: Product Hunt

**Nome do produto:** TaskZap

**Tagline:**
```
Manage tasks & finances by sending WhatsApp messages
```

**Descrição:**
```
TaskZap lets you manage tasks, track expenses, and receive smart reminders — all through WhatsApp. No app to install, no complex UI. Just send a message like "meeting tomorrow 3pm" or "spent $15 on groceries" and TaskZap handles the rest.

Built for the Brazilian market where WhatsApp is the #1 app on everyone's phone.

Free plan available. Pro at R$4.70/month.
```

**Link:** https://taskzap.app

---

## Notas de execução

- Espaçar posts com 30 min de intervalo
- Registrar em SOUL.md: data/hora de cada post + link
- Monitorar replies nas primeiras 4h e responder todos os comentários
- Se HN atingir 10+ pontos nas primeiras 2h: mencionar no X
