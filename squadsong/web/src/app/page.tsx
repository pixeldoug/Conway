import Link from "next/link";

const steps = [
  {
    icon: "🎙️",
    title: "Add SquadSong to your server",
    description: "Invite the bot and it joins your Discord voice channel when you're ready to play.",
  },
  {
    icon: "🎮",
    title: "Play your game",
    description: "SquadSong listens in the background — the banter, the clutches, the rage quits.",
  },
  {
    icon: "🎵",
    title: "Get your squad anthem",
    description: "Run /generate and receive a custom AI-made song capturing your session's best moments.",
  },
];

const testimonials = [
  {
    text: "We went 1v4 on eco round and the song literally had a chorus about it. This is insane.",
    author: "mxrphx",
    game: "CS2",
  },
  {
    text: "My friends and I play every Friday. Now we have a song for every session. It's our thing.",
    author: "valkyrie_gg",
    game: "Valorant",
  },
  {
    text: "The vibe was chaotic trash and the song perfectly matched — punk rock energy 😂",
    author: "n0mercy_",
    game: "COD Warzone",
  },
];

export default function Home() {
  const inviteUrl = `https://discord.com/api/oauth2/authorize?client_id=${process.env.NEXT_PUBLIC_DISCORD_CLIENT_ID}&permissions=36700160&scope=bot+applications.commands`;

  return (
    <main className="min-h-screen">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-gray-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span className="text-xl font-bold tracking-tight">
            Squad<span className="text-brand-500">Song</span>
          </span>
          <div className="flex items-center gap-4">
            <Link
              href="/dashboard"
              className="text-sm text-gray-400 hover:text-white transition-colors"
            >
              Dashboard
            </Link>
            <a
              href={inviteUrl}
              className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium hover:bg-brand-700 transition-colors"
            >
              Add to Discord
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-20 text-center">
        <div className="absolute inset-0 bg-gradient-radial from-brand-900/30 via-transparent to-transparent" />
        <div className="relative z-10 max-w-4xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-4 py-1.5 text-sm text-brand-400">
            <span className="h-2 w-2 rounded-full bg-brand-400 animate-pulse" />
            Powered by AI · Every session is unique
          </div>
          <h1 className="mb-6 text-5xl font-extrabold leading-tight tracking-tight md:text-7xl">
            Your squad's best
            <br />
            <span className="bg-gradient-to-r from-brand-400 to-purple-400 bg-clip-text text-transparent">
              moments, as a song.
            </span>
          </h1>
          <p className="mx-auto mb-10 max-w-xl text-lg text-gray-400">
            SquadSong listens to your Discord gaming sessions and transforms the chaos, the clutches,
            and the banter into a custom AI-generated anthem.
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href={inviteUrl}
              className="glow-brand rounded-xl bg-brand-600 px-8 py-3.5 text-base font-semibold hover:bg-brand-700 transition-all"
            >
              Add to Discord — it's free
            </a>
            <Link
              href="/dashboard"
              className="rounded-xl border border-white/10 bg-white/5 px-8 py-3.5 text-base font-semibold hover:bg-white/10 transition-all"
            >
              View your songs
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="mb-4 text-center text-3xl font-bold md:text-4xl">How it works</h2>
        <p className="mb-16 text-center text-gray-400">Three commands. One epic song.</p>
        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((step, i) => (
            <div
              key={i}
              className="rounded-2xl border border-white/5 bg-white/[0.03] p-8 hover:border-brand-500/30 transition-colors"
            >
              <div className="mb-4 text-4xl">{step.icon}</div>
              <h3 className="mb-2 text-lg font-semibold">{step.title}</h3>
              <p className="text-sm text-gray-400">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-y border-white/5 bg-white/[0.02] py-24">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-16 text-center text-3xl font-bold md:text-4xl">
            Squads are loving it
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="rounded-2xl border border-white/5 bg-white/[0.03] p-6"
              >
                <p className="mb-4 text-gray-300">"{t.text}"</p>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <span className="font-medium text-gray-400">@{t.author}</span>
                  <span>·</span>
                  <span>{t.game}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h2 className="mb-4 text-3xl font-bold md:text-4xl">
          Ready to hear what your squad sounds like?
        </h2>
        <p className="mb-8 text-gray-400">
          Free to start. Your first 3 songs are on us.
        </p>
        <a
          href={inviteUrl}
          className="glow-brand inline-block rounded-xl bg-brand-600 px-8 py-3.5 text-base font-semibold hover:bg-brand-700 transition-all"
        >
          Add SquadSong to Discord
        </a>
      </section>

      <footer className="border-t border-white/5 py-8 text-center text-sm text-gray-600">
        © {new Date().getFullYear()} SquadSong · Not affiliated with Discord or Suno
      </footer>
    </main>
  );
}
