import { motion } from "framer-motion";
import { applyFillToPrompt } from "../lib/fillBlanks";
import type { Player, RoundReply } from "../types";

interface ThreadRevealProps {
  title?: string;
  subtitle?: string;
  promptText: string;
  mainCharacter?: Player;
  replies: RoundReply[];
  funniestReplyId?: string;
  worstReplyId?: string;
  onContinue?: () => void;
  buttonLabel?: string;
}

export function ThreadReveal({
  title = "The comments are live",
  subtitle = "Fake usernames. Real consequences.",
  promptText,
  mainCharacter,
  replies,
  funniestReplyId,
  worstReplyId,
  onContinue,
  buttonLabel = "Open Voting"
}: ThreadRevealProps) {
  return (
    <div className="space-y-4">
      <div className="rounded-[2rem] border border-white/10 bg-panel p-5 shadow-glass backdrop-blur">
        <div className="mb-3 text-[0.65rem] uppercase tracking-[0.3em] text-neon-blue">Reveal thread</div>
        <h2 className="font-display text-3xl font-black uppercase text-white">{title}</h2>
        <p className="mt-2 text-sm text-fog">{subtitle}</p>
      </div>

      <div className="rounded-[1.8rem] border border-white/10 bg-panel p-4 shadow-glass backdrop-blur">
        <div className="mb-2 flex items-center gap-3">
          <div className="h-11 w-11 rounded-full bg-gradient-to-br from-neon-pink/80 to-neon-blue/80" />
          <div>
            <div className="text-sm font-semibold text-white">@{mainCharacter?.name.toLowerCase().replace(/\s+/g, "") ?? "maincharacter"}</div>
            <div className="text-xs text-fog">posted this with zero shame</div>
          </div>
        </div>
        <p className="text-lg font-semibold leading-relaxed text-white">{promptText}</p>
      </div>

      <div className="space-y-3">
        {replies.map((reply, index) => (
          <motion.div
            key={reply.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
            className={`rounded-[1.8rem] border p-4 shadow-glass backdrop-blur ${
              funniestReplyId === reply.id
                ? "border-neon-blue/40 bg-neon-blue/10"
                : worstReplyId === reply.id
                  ? "border-neon-red/30 bg-neon-red/10"
                  : "border-white/10 bg-panel"
            }`}
          >
            <div className="mb-2 flex items-center gap-3">
              <div className="h-11 w-11 rounded-full bg-gradient-to-br from-neon-blue/80 via-neon-purple/80 to-neon-pink/80" />
              <div>
                <div className="text-sm font-semibold text-white">@{reply.playerName.toLowerCase().replace(/\s+/g, "_")}</div>
                <div className="text-xs text-fog">replying for the culture</div>
              </div>
            </div>

            <p className="text-base leading-relaxed text-white">{applyFillToPrompt(promptText, reply.text)}</p>
            <p className="mt-1 text-xs text-fog">fill: {reply.text}</p>

            <div className="mt-4 flex items-center justify-between text-xs text-fog">
              <div className="flex items-center gap-3">
                <span>♡ {reply.likes}</span>
                <span>↺ {Math.floor(reply.likes / 5)}</span>
                <span>ratio {Math.max(1, Math.floor(reply.likes / 12))}x</span>
              </div>
              {funniestReplyId === reply.id ? (
                <span className="rounded-full border border-neon-blue/30 bg-neon-blue/10 px-2 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-neon-blue">
                  Most liked
                </span>
              ) : null}
              {worstReplyId === reply.id ? (
                <span className="rounded-full border border-neon-red/30 bg-neon-red/10 px-2 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-neon-red">
                  Ratio’d
                </span>
              ) : null}
              <div className="h-2 w-24 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-neon-pink to-neon-blue"
                  style={{ width: `${Math.min(100, Math.floor(reply.likes / 2))}%` }}
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {onContinue ? (
        <button
          type="button"
          onClick={onContinue}
          className="w-full rounded-3xl border border-neon-blue/30 bg-gradient-to-r from-neon-blue to-neon-purple px-5 py-4 font-display text-base font-black uppercase tracking-[0.16em] text-white shadow-neon"
        >
          {buttonLabel}
        </button>
      ) : null}
    </div>
  );
}
