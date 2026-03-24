# Conway — Autonomous AI Agents

This workspace contains autonomous AI agents built on top of the [Conway Automaton](https://github.com/Conway-Research/automaton) runtime.

Each agent is a self-contained project: it has its own product code, a `genesis.md` (its mission), and a `skills/` folder (what it knows how to do). The shared runtime (`automaton-base/`) powers all of them.

---

## Structure

```
Conway/
  automaton-base/        — Shared agent runtime (Conway Automaton engine)
  
  taskzap/               — Agent 1: WhatsApp task & finance manager
    src/                   Product code (Node.js + Fastify)
    landing/               Landing page
    genesis.md             TaskZap Agent mission
    skills/
      promote.md           Multi-channel launch playbook
    Dockerfile
  
  squadsong/             — Agent 2: Discord gaming session → AI song
    bot/                   Discord bot (discord.js + voice)
    web/                   Dashboard (Next.js 15)
    supabase/              DB schema
    genesis.md             SquadSong Agent mission
    skills/
      promote.md           Gamer community launch playbook

  setup.sh               — Initial workspace setup
```

---

## Agents

### TaskZap — `taskzap/`
Manages tasks and personal finances entirely through WhatsApp. Users send natural language messages and receive smart reminders, financial summaries and reports.

- **Status:** Live at [taskzap.app](https://taskzap.app)
- **Stack:** Node.js, Fastify, Baileys (WhatsApp), SQLite, Stripe
- **Run agent:** `cd automaton-base && node dist/index.js --run`

### SquadSong — `squadsong/`
Discord bot that joins gaming voice channels, transcribes the session, extracts highlights with GPT-4o and generates a custom AI song via Suno.

- **Status:** In development
- **Stack:** discord.js, Deepgram, GPT-4o, Suno API, Next.js, Supabase
- **Run bot:** `cd squadsong/bot && npm run dev`
- **Run web:** `cd squadsong/web && npm run dev`

---

## How the Automaton works

Each agent uses the same runtime loop:

```
Wake up → Check credits → Think (GPT-4o) → Act (tools) → Persist → Sleep
```

The agent's mission is defined in `genesis.md` and stored in its SQLite database after setup. Skills in `skills/` extend what the agent can do (e.g. promote itself across channels).

To launch a new agent:

```bash
cd automaton-base
node dist/index.js --run
# Enter the agent name and paste the genesis.md content when prompted
```

---

## Prerequisites

- Node.js 20+
- Conway API key ([conway.tech](https://conway.tech))
- ~$30 USDC on Base network (agent pays for its own compute)
