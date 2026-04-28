import type { Player } from "../types";

interface ScoreboardProps {
  players: Player[];
}

export function Scoreboard({ players }: ScoreboardProps) {
  const sorted = [...players].sort((a, b) => {
    if (b.score !== a.score) {
      return b.score - a.score;
    }
    return b.wins - a.wins;
  });

  return (
    <div className="rounded-[2rem] border border-white/10 bg-panel p-5 shadow-glass backdrop-blur">
      <div className="mb-3 text-[0.65rem] uppercase tracking-[0.3em] text-neon-blue">Scoreboard</div>
      <div className="space-y-3">
        {sorted.map((player, index) => (
          <div key={player.id} className="flex items-center justify-between rounded-3xl bg-white/5 px-4 py-3">
            <div>
              <div className="text-xs uppercase tracking-[0.24em] text-fog">#{index + 1}</div>
              <div className="text-sm font-semibold text-white">{player.name}</div>
            </div>
            <div className="text-right">
              <div className="text-lg font-black text-white">{player.score}</div>
              <div className="text-xs text-fog">
                {player.wins} wins • {player.ratioCount} ratio’d
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
