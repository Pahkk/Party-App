import { motion } from "framer-motion";

interface SplashScreenProps {
  canResume: boolean;
  onStart: () => void;
  onResume: () => void;
}

export function SplashScreen({ canResume, onStart, onResume }: SplashScreenProps) {
  return (
    <div className="flex h-full flex-col justify-between py-8">
      <div className="rounded-[2rem] border border-white/10 bg-panel p-6 shadow-glass backdrop-blur">
        <div className="mb-4 inline-flex rounded-full border border-neon-pink/30 bg-neon-pink/10 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.26em] text-neon-pink">
          18+ chaotic local party game
        </div>
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display text-5xl font-black uppercase leading-none tracking-tight text-white"
        >
          Ratio’d
          <span className="block animate-glitch text-neon-blue">After Dark</span>
        </motion.h1>
        <p className="mt-4 max-w-sm text-base text-fog">
          Fake tweet threads, cursed community notes, and vote-based public humiliation for the funniest person in the room.
        </p>

        <div className="mt-6 space-y-3 text-sm text-fog">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
            <div className="mb-2 text-[0.65rem] uppercase tracking-[0.3em] text-neon-blue">Tonight’s feed</div>
            <div className="space-y-2">
              <p className="rounded-2xl bg-black/30 p-3 text-white">Nikita: I could definitely survive prison through charisma alone.</p>
              <p className="rounded-2xl border border-white/10 bg-neon-pink/10 p-3 text-white">Reply: your honor, my client is stupid</p>
              <p className="rounded-2xl border border-white/10 bg-neon-blue/10 p-3 text-white">
                Readers added context: confidence was used in place of a plan.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-3 pb-6">
        <button
          type="button"
          onClick={onStart}
          className="w-full rounded-3xl border border-neon-pink/30 bg-gradient-to-r from-neon-pink to-neon-purple px-5 py-4 font-display text-lg font-black uppercase tracking-[0.18em] text-white shadow-hot transition hover:scale-[1.01]"
        >
          Start The Mess
        </button>
        {canResume ? (
          <button
            type="button"
            onClick={onResume}
            className="w-full rounded-3xl border border-white/10 bg-white/5 px-5 py-4 text-sm font-semibold uppercase tracking-[0.22em] text-fog transition hover:text-white"
          >
            Resume Saved Game
          </button>
        ) : null}
      </div>
    </div>
  );
}
