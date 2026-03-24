# SquadSong

> Turn your Discord gaming sessions into AI-generated music.

SquadSong listens to your voice channel during a gaming session, transcribes the banter and highlights, extracts the best moments with GPT-4o, and generates a custom song via Suno AI.

---

## Structure

```
squadsong/
  bot/          Discord bot (Node.js + TypeScript)
  web/          Dashboard (Next.js 15 + Tailwind)
  supabase/     Database schema
```

---

## Quick Start

### 1. Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. Run `supabase/schema.sql` in the SQL editor

### 2. Discord Bot

1. Create an app at [discord.com/developers](https://discord.com/developers/applications)
2. Enable **Server Members Intent** and **Message Content Intent**
3. Copy the bot token and application ID

```bash
cd bot
cp .env.example .env   # fill in your keys
npm install
npm run dev
```

Bot commands:
- `/join` — enters your voice channel and starts recording
- `/generate` — stops recording and generates the song (~2 min)
- `/leave` — leaves without generating

### 3. Web Dashboard

```bash
cd web
cp .env.example .env.local   # fill in your keys
npm install
npm run dev                  # http://localhost:3000
```

### 4. Suno API (unofficial proxy)

The official Suno API is not publicly available yet. Deploy the community proxy:

```bash
git clone https://github.com/gcui-art/suno-api
# follow their setup instructions
# then set SUNO_API_URL in bot/.env
```

---

## Tech Stack

| Layer | Tech |
|---|---|
| Bot | discord.js, @discordjs/voice, TypeScript |
| Transcription | Deepgram nova-2 (real-time) |
| AI | GPT-4o (highlights + prompt) |
| Music | Suno API |
| Database | Supabase (PostgreSQL) |
| Dashboard | Next.js 15, Tailwind CSS |

---

## Deployment

- **Bot** → [Railway](https://railway.app) or [Fly.io](https://fly.io)
- **Web** → [Vercel](https://vercel.com)
