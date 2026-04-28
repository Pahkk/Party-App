import { motion } from "framer-motion";
import { gameModes } from "../data/gameContent";

interface ModeSelectProps {
  selectedModeId: string | null;
  onSelect: (modeId: string) => void;
}

export function ModeSelect({ selectedModeId, onSelect }: ModeSelectProps) {
  return (
    <div className="space-y-4">
      {gameModes.map((mode, index) => (
        <motion.button
          key={mode.id}
          type="button"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
          onClick={() => onSelect(mode.id)}
          className={`w-full rounded-[2rem] border p-5 text-left shadow-glass backdrop-blur transition ${
            selectedModeId === mode.id
              ? "border-neon-blue/40 bg-neon-blue/10 shadow-neon"
              : "border-white/10 bg-panel hover:border-white/20"
          }`}
        >
          <div className="mb-2 text-[0.65rem] uppercase tracking-[0.3em] text-neon-pink">{mode.promptLabel}</div>
          <div className="font-display text-2xl font-black uppercase text-white">{mode.name}</div>
          <div className="mt-2 text-sm text-fog">{mode.blurb}</div>
        </motion.button>
      ))}
    </div>
  );
}
