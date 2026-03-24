# Skill: Promoção do SquadSong

Esta skill define como promover o SquadSong nos canais de distribuição após o lançamento.
Execute cada canal uma vez, com intervalo de 30 minutos entre cada post.

O público-alvo é: gamers de 18-28 anos que jogam CS2, Valorant, COD Warzone com amigos no Discord.
Tom: descontraído, meme-friendly, direto. Não use termos corporativos.

---

## Canal 1: Reddit r/GlobalOffensive (CS2)

**Subreddit:** r/GlobalOffensive

**Título:**
```
We built a Discord bot that turns your match comms into an AI-generated song
```

**Corpo:**
```
Hey r/GO,

My squad spends half our sessions screaming at each other and the other half laughing about it after. We built something for that.

**SquadSong** is a Discord bot that:
1. Joins your voice channel during the match
2. Listens to everything (the callouts, the rage, the clutch reactions)
3. When you're done, run `/generate` and it makes a custom AI song about your session

The song actually reflects what happened — if you were losing all game, the vibe is tragic. If someone pulled off a 1v4, it goes hard.

Takes ~2 minutes to generate. Works with CS2, Valorant, COD, whatever.

Free to use right now: https://squadsong.com

Would love feedback from the community 🎵
```

---

## Canal 2: Reddit r/VALORANT

**Subreddit:** r/VALORANT

**Título:**
```
Made a bot that generates a custom song from your Discord voice channel after every session
```

**Corpo:**
```
Hey Valorant community,

After every session with my friends we always recap the highlights — the dumb plays, the lucky clutches, the friendly fire.

We built **SquadSong**: a Discord bot that listens to your voice channel during a session and generates a unique AI song capturing all of it.

- 🎙️ `/join` — bot enters your VC and starts listening
- 🎮 Play your game
- 🎵 `/generate` — get your squad's anthem (~2 min)

The song style adapts to the session vibe. Epic session? Epic music. Chaotic session? Chaotic music.

Free to try: https://squadsong.com

What agent mains are you running? (Asking for the song prompt 😂)
```

---

## Canal 3: Reddit r/discordapp

**Subreddit:** r/discordapp

**Título:**
```
[Bot] SquadSong – turns your voice channel gaming session into an AI-generated song
```

**Corpo:**
```
Hey r/discordapp!

Built a bot for gaming squads that I think a lot of you will enjoy:

**SquadSong** listens to your gaming voice channel and when you're done playing, generates a custom AI song that captures the session's best moments.

Commands:
- `/join` — joins your VC and starts recording
- `/generate` — stops recording and generates the song
- `/leave` — leave without generating

Works with CS2, Valorant, COD, any game where you talk to your squad.

Invite link: https://squadsong.com

Lmk if you have feature requests!
```

---

## Canal 4: X (Twitter/X)

**Tweet 1:**
```
built a discord bot that turns your gaming session into a song

/join → plays with your squad
/generate → get your anthem

the song actually matches the vibe. epic win = epic music. chaotic loss = chaotic music

squadsong.com
```

**Tweet 2 (reply):**
```
works with cs2, valorant, cod, whatever

listens to your vc, extracts the highlights with gpt-4o, generates the track with suno

2 minutes from /generate to having a song in your server
```

---

## Canal 5: Hacker News (Show HN)

**Título:**
```
Show HN: SquadSong – Discord bot that turns gaming sessions into AI-generated music
```

**Corpo:**
```
Hey HN,

SquadSong is a Discord bot that listens to your gaming voice channel and generates a custom song from the session when you're done.

How it works:
1. Bot joins your voice channel and transcribes audio in real-time (Deepgram)
2. GPT-4o extracts highlights and determines the session's mood
3. Generates a Suno prompt based on the session
4. Returns a unique song to your Discord channel

The technical challenge was making real-time multi-speaker transcription work reliably over Discord's Opus audio — Discord doesn't give you a clean audio stream per speaker, so we had to work with the voice receiver API and handle the per-user stream subscriptions carefully.

Stack: discord.js + @discordjs/voice, Deepgram nova-2, GPT-4o, Suno API (unofficial proxy), Next.js dashboard, Supabase.

Free to use: https://squadsong.com
```

---

## Canal 6: Discord servers de CS2/Valorant

Encontre servidores públicos no Discord relevantes para CS2, Valorant e jogos FPS.
Use a ferramenta de busca do Discord ou disboard.org para localizar servidores com canal #bot-showcase ou #off-topic.

**Mensagem:**
```
Hey! Built a Discord bot you might like — SquadSong turns your gaming voice sessions into AI-generated songs. /join to start recording, /generate after the match to get your squad's anthem. Free to try: squadsong.com
```

Não poste em mais de 3 servidores por dia para evitar ser banido por spam.

---

## Notas de execução

- Espaçar posts com 30 min de intervalo
- Registrar em SOUL.md: data/hora de cada post + link
- Monitorar replies nas primeiras 4h e responder todos os comentários
- Se algum post atingir 50+ upvotes: mencionar no X e no próximo post referenciar o traction
- Foco em comunidades de CS2 e Valorant — maior densidade de squads que jogam no Discord
