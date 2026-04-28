import { motion } from "framer-motion";
import type { Player, ResponseKind } from "../types";

interface TweetCardProps {
  mainCharacter?: Player;
  promptText: string;
  roundNumber: number;
  responseKind: ResponseKind;
  chaosLabel?: string;
}

const responseLabels: Record<ResponseKind, string> = {
  reply: "2-word fills",
  "community-note": "Fake context",
  quote: "Quote tweet chaos",
  "pile-on": "Pile on"
};

export function TweetCard({ mainCharacter, promptText, roundNumber, responseKind, chaosLabel }: TweetCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-[2rem] border border-white/10 bg-panel p-5 shadow-glass backdrop-blur"
    >
      <div className="mb-4 flex items-center justify-between">
        <div>
          <div className="text-[0.65rem] uppercase tracking-[0.28em] text-neon-blue">Round {roundNumber}</div>
          <div className="mt-1 text-lg font-semibold text-white">{mainCharacter?.name ?? "Main Character"}</div>
          <div className="text-sm text-fog">{responseLabels[responseKind]}</div>
        </div>
        {chaosLabel ? (
          <div className="rounded-full border border-neon-red/30 bg-neon-red/10 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-neon-red">
            {chaosLabel}
          </div>
        ) : null}
      </div>

      <div className="rounded-[1.6rem] border border-white/10 bg-black/30 p-4">
        <div className="mb-2 flex items-center gap-2 text-xs text-fog">
          <div className="h-10 w-10 rounded-full bg-gradient-to-br from-neon-pink/80 to-neon-blue/80" />
          <div>
            <div className="font-semibold text-white">@{mainCharacter?.name.toLowerCase().replace(/\s+/g, "") ?? "maincharacter"}</div>
            <div>posted this with zero shame</div>
          </div>
        </div>
        <p className="text-xl font-semibold leading-relaxed text-white">{promptText}</p>
      </div>
    </motion.div>
  );
}
