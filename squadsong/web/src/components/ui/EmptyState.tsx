export function EmptyState() {
  const inviteUrl = `https://discord.com/api/oauth2/authorize?client_id=${process.env.NEXT_PUBLIC_DISCORD_CLIENT_ID}&permissions=36700160&scope=bot+applications.commands`;

  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 py-24 text-center">
      <div className="mb-4 text-5xl">🎵</div>
      <h2 className="mb-2 text-xl font-semibold">No songs yet</h2>
      <p className="mb-6 max-w-sm text-sm text-gray-400">
        Add SquadSong to your Discord server, hop in a voice channel, play a game and run{" "}
        <code className="rounded bg-white/5 px-1 text-brand-400">/generate</code>.
      </p>
      <a
        href={inviteUrl}
        className="rounded-xl bg-brand-600 px-6 py-2.5 text-sm font-semibold hover:bg-brand-700 transition-colors"
      >
        Add SquadSong to Discord
      </a>
    </div>
  );
}
