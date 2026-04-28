import { motion } from "framer-motion";
import type { ChaosCard as ChaosCardType } from "../types";

interface ChaosCardProps {
  card?: ChaosCardType;
  onContinue: () => void;
}

export function ChaosCard({ card, onContinue }: ChaosCardProps) {
  if (!card) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, rotate: -2 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      className="space-y-4"
    >
      <div className="rounded-[2.2rem] border border-neon-red/30 bg-gradient-to-br from-neon-red/20 via-panel to-neon-purple/20 p-6 shadow-danger backdrop-blur">
        <div className="mb-2 text-[0.65rem] uppercase tracking-[0.3em] text-neon-red">Chaos card drawn</div>
        <h2 className="font-display text-4xl font-black uppercase text-white">{card.title}</h2>
        <p className="mt-3 text-base leading-relaxed text-fog">{card.description}</p>
      </div>

      <button
        type="button"
        onClick={onContinue}
        className="w-full rounded-3xl border border-neon-red/30 bg-gradient-to-r from-neon-red to-neon-pink px-5 py-4 font-display text-base font-black uppercase tracking-[0.16em] text-white shadow-danger"
      >
        Unleash Chaos
      </button>
    </motion.div>
  );
}
