import { useState } from "react";
import { containsBadWords, getModerationError } from "../lib/moderation";
import type { PlayMode } from "../types";

interface PlayerSetupProps {
  onStart: (names: string[], playMode: PlayMode) => void;
}

export function PlayerSetup({ onStart }: PlayerSetupProps) {
  const [input, setInput] = useState("");
  const [players, setPlayers] = useState<string[]>([""]);
  const [playMode, setPlayMode] = useState<PlayMode>("pass-phone");
  const [error, setError] = useState("");

  function addPlayer() {
    const trimmed = input.trim();
    if (!trimmed) {
      return;
    }
    if (containsBadWords(trimmed)) {
      setError(getModerationError("name"));
      return;
    }
    setPlayers((current) => [...current.filter(Boolean), trimmed]);
    setInput("");
    setError("");
  }

  function removePlayer(index: number) {
    setPlayers((current) => current.filter((_, currentIndex) => currentIndex !== index));
  }

  function handleSubmit() {
    const names = [...new Set(players.filter(Boolean).map((name) => name.trim()).filter((name) => name.length > 0))];
    if (input.trim()) {
      if (containsBadWords(input.trim())) {
        setError(getModerationError("name"));
        return;
      }
      names.push(input.trim());
    }
    if (names.length < 3) {
      return;
    }
    if (names.some((name) => containsBadWords(name))) {
      setError(getModerationError("name"));
      return;
    }
    setError("");
    onStart(names.slice(0, 10), playMode);
  }

  return (
    <div className="space-y-4">
      <div className="rounded-[2rem] border border-white/10 bg-panel p-5 shadow-glass backdrop-blur">
        <div className="mb-2 text-[0.65rem] uppercase tracking-[0.3em] text-neon-blue">Join the local game</div>
        <h2 className="font-display text-3xl font-black uppercase text-white">Assemble the menace</h2>
        <p className="mt-2 text-sm text-fog">Add at least 3 players. Best with 4-8 people and a terrible sense of restraint.</p>

        <div className="mt-5 flex gap-2">
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                addPlayer();
              }
            }}
            maxLength={20}
            placeholder="Add a name"
            className="flex-1 rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none placeholder:text-fog/60 focus:border-neon-blue/40"
          />
          <button
            type="button"
            onClick={addPlayer}
            className="rounded-2xl border border-neon-blue/30 bg-neon-blue/15 px-4 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-neon-blue"
          >
            Add
          </button>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {players.filter(Boolean).map((name, index) => (
            <button
              key={`${name}-${index}`}
              type="button"
              onClick={() => removePlayer(index)}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-white transition hover:border-neon-pink/40"
            >
              {name} <span className="text-fog">×</span>
            </button>
          ))}
        </div>
        {error ? <p className="mt-3 text-sm text-neon-red">{error}</p> : null}
      </div>

      <div className="rounded-[2rem] border border-white/10 bg-panel p-5 shadow-glass backdrop-blur">
        <div className="mb-3 text-[0.65rem] uppercase tracking-[0.3em] text-neon-pink">Play mode</div>
        <div className="grid gap-3">
          {[
            {
              id: "pass-phone" as const,
              title: "Pass-the-phone mode",
              blurb: "One phone. Players type in sequence and keep replies anonymous."
            },
            {
              id: "local-party" as const,
              title: "Local party mode",
              blurb: "Same game flow, but faster prompts and less secrecy policing."
            }
          ].map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => setPlayMode(mode.id)}
              className={`rounded-3xl border px-4 py-4 text-left transition ${
                playMode === mode.id
                  ? "border-neon-pink/40 bg-neon-pink/10 shadow-hot"
                  : "border-white/10 bg-white/5 hover:border-white/20"
              }`}
            >
              <div className="font-semibold text-white">{mode.title}</div>
              <div className="mt-1 text-sm text-fog">{mode.blurb}</div>
            </button>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={handleSubmit}
        disabled={[...new Set([...players.filter(Boolean), input.trim()].filter(Boolean))].length < 3}
        className="w-full rounded-3xl border border-neon-blue/30 bg-gradient-to-r from-neon-blue to-neon-purple px-5 py-4 font-display text-lg font-black uppercase tracking-[0.18em] text-white shadow-neon disabled:cursor-not-allowed disabled:opacity-50"
      >
        Start Game
      </button>
    </div>
  );
}
