import type { Player } from "../types";
import { playerTitles } from "../data/gameContent";

interface EndGameProps {
  players: Player[];
  funniestReply: string;
  mostRatioed?: Player;
  onNewGame: () => void;
}

function assignTitle(player: Player): string {
  if (player.ratioCount >= 3) {
    return playerTitles[0];
  }
  if (player.wins >= 2) {
    return playerTitles[1];
  }
  if (player.bonusAwards >= 2) {
    return playerTitles[4];
  }
  if (player.laughsCaused >= 3) {
    return playerTitles[2];
  }
  return playerTitles[3];
}

export function EndGame({ players, funniestReply, mostRatioed, onNewGame }: EndGameProps) {
  const sorted = [...players].sort((a, b) => b.score - a.score);
  const winner = sorted[0];
  const mostLaughsPlayer = [...players].sort((a, b) => b.laughsCaused - a.laughsCaused)[0];
  const shareText = [
    "Ratio’d After Dark results",
    `Winner: ${winner?.name ?? "Nobody"} (${winner?.score ?? 0} pts)`,
    `Most ratio’d: ${mostRatioed?.name ?? "Nobody"}`,
    `Funniest fill: ${funniestReply || "No survivors"}`
  ].join("\n");

  return (
    <div className="space-y-4">
      <div className="rounded-[2rem] border border-neon-blue/30 bg-panel p-5 shadow-neon backdrop-blur">
        <div className="mb-2 text-[0.65rem] uppercase tracking-[0.3em] text-neon-blue">Final rankings</div>
        <h2 className="font-display text-3xl font-black uppercase text-white">{winner?.name} wins the timeline</h2>
        <p className="mt-2 text-sm text-fog">Shareable result card energy, minus the public records request.</p>
      </div>

      <div className="rounded-[2rem] border border-white/10 bg-panel p-5 shadow-glass backdrop-blur">
        <div className="mb-2 text-[0.65rem] uppercase tracking-[0.3em] text-neon-pink">Highlights</div>
        <div className="space-y-3 text-sm text-white">
          <p><span className="text-fog">Funniest fill:</span> {funniestReply || "No survivors."}</p>
          <p><span className="text-fog">Most ratio’d player:</span> {mostRatioed?.name ?? "Nobody"} </p>
          <p><span className="text-fog">Most laughs caused:</span> {mostLaughsPlayer?.name ?? "Nobody"}</p>
        </div>
      </div>

      <div className="rounded-[2rem] border border-white/10 bg-panel p-5 shadow-glass backdrop-blur">
        <div className="space-y-3">
          {sorted.map((player, index) => (
            <div key={player.id} className="rounded-3xl bg-white/5 px-4 py-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs uppercase tracking-[0.24em] text-fog">#{index + 1}</div>
                  <div className="text-lg font-semibold text-white">{player.name}</div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-black text-white">{player.score} pts</div>
                  <div className="text-xs text-neon-blue">{assignTitle(player)}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={() => void navigator.clipboard.writeText(shareText)}
        className="w-full rounded-3xl border border-neon-blue/30 bg-neon-blue/10 px-5 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-neon-blue"
      >
        Copy Fake Result Card
      </button>

      <button
        type="button"
        onClick={onNewGame}
        className="w-full rounded-3xl border border-neon-pink/30 bg-gradient-to-r from-neon-pink to-neon-purple px-5 py-4 font-display text-base font-black uppercase tracking-[0.16em] text-white shadow-hot"
      >
        Start A New Disaster
      </button>
    </div>
  );
}
