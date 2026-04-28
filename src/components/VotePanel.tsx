import { useEffect, useMemo, useState } from "react";
import { applyFillToPrompt } from "../lib/fillBlanks";
import type { RoundReply } from "../types";

interface VotePanelProps {
  promptText: string;
  replies: RoundReply[];
  onSubmit: (
    funniestReplyId: string,
    worstReplyId: string,
    bonusReplyId: string | undefined,
    likesByReplyId: Record<string, number>
  ) => void;
}

export function VotePanel({ promptText, replies, onSubmit }: VotePanelProps) {
  const [bonusReplyId, setBonusReplyId] = useState<string>("");
  const [likesByReplyId, setLikesByReplyId] = useState<Record<string, number>>(() =>
    Object.fromEntries(replies.map((reply) => [reply.id, 0]))
  );
  const [secondsLeft, setSecondsLeft] = useState(30);
  const [submitted, setSubmitted] = useState(false);

  function updateLikes(replyId: string, delta: number) {
    setLikesByReplyId((current) => ({
      ...current,
      [replyId]: Math.max(0, (current[replyId] ?? 0) + delta)
    }));
  }

  const sortedByLikes = useMemo(() => {
    return [...replies].sort((left, right) => {
      const likeDiff = (likesByReplyId[right.id] ?? 0) - (likesByReplyId[left.id] ?? 0);
      if (likeDiff !== 0) {
        return likeDiff;
      }
      return right.likes - left.likes;
    });
  }, [likesByReplyId, replies]);

  const funniestReplyId = sortedByLikes[0]?.id ?? "";
  const worstReplyId = sortedByLikes[sortedByLikes.length - 1]?.id ?? "";
  const canSubmit = !submitted && replies.length > 1 && funniestReplyId !== worstReplyId;

  useEffect(() => {
    if (secondsLeft <= 0 || submitted) {
      return;
    }
    const timeout = window.setTimeout(() => {
      setSecondsLeft((current) => Math.max(0, current - 1));
    }, 1000);
    return () => window.clearTimeout(timeout);
  }, [secondsLeft, submitted]);

  useEffect(() => {
    if (secondsLeft === 0 && canSubmit) {
      setSubmitted(true);
      onSubmit(funniestReplyId, worstReplyId, bonusReplyId || undefined, likesByReplyId);
    }
  }, [bonusReplyId, canSubmit, funniestReplyId, likesByReplyId, onSubmit, secondsLeft, worstReplyId]);

  function submitNow() {
    if (!canSubmit) {
      return;
    }
    setSubmitted(true);
    onSubmit(funniestReplyId, worstReplyId, bonusReplyId || undefined, likesByReplyId);
  }

  return (
    <div className="space-y-4">
      <div className="rounded-[2rem] border border-white/10 bg-panel p-5 shadow-glass backdrop-blur">
        <div className="mb-2 flex items-center justify-between">
          <div className="text-[0.65rem] uppercase tracking-[0.3em] text-neon-pink">Voting time</div>
          <div className="rounded-full border border-neon-blue/30 bg-neon-blue/10 px-3 py-2 text-sm font-semibold text-neon-blue">
            {secondsLeft}s
          </div>
        </div>
        <h2 className="font-display text-3xl font-black uppercase text-white">Like the funniest fill</h2>
        <p className="mt-2 rounded-3xl border border-white/10 bg-black/25 p-4 text-sm leading-relaxed text-white">{promptText}</p>
      </div>

      <div className="rounded-[2rem] border border-white/10 bg-panel p-5 shadow-glass backdrop-blur">
        <div className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-neon-blue">Vote with likes</div>
        <div className="grid gap-3">
          {replies.map((reply) => {
            const voteLikes = likesByReplyId[reply.id] ?? 0;
            const isTop = funniestReplyId === reply.id;
            const isBottom = worstReplyId === reply.id;

            return (
              <div
                key={`likes-${reply.id}`}
                className={`rounded-3xl border px-4 py-4 transition ${
                  isTop
                    ? "border-neon-blue/40 bg-neon-blue/10"
                    : isBottom
                      ? "border-neon-red/30 bg-neon-red/10"
                      : "border-white/10 bg-white/5"
                }`}
              >
                <div className="text-xs uppercase tracking-[0.24em] text-fog">@{reply.playerName}</div>
                <div className="mt-2 text-white">{applyFillToPrompt(promptText, reply.text)}</div>
                <div className="mt-1 text-xs text-fog">fill: {reply.text}</div>
                <div className="mt-4 flex items-center justify-between gap-3">
                  <div className="text-sm text-fog">Vote likes: {voteLikes}</div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => updateLikes(reply.id, -1)}
                      className="rounded-full border border-white/10 bg-black/20 px-3 py-2 text-sm text-fog"
                    >
                      -
                    </button>
                    <button
                      type="button"
                      onClick={() => updateLikes(reply.id, 1)}
                      className="rounded-full border border-neon-pink/30 bg-neon-pink/10 px-4 py-2 text-sm font-semibold text-neon-pink"
                    >
                      Like
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="rounded-[2rem] border border-white/10 bg-panel p-5 shadow-glass backdrop-blur">
        <div className="mb-2 text-sm font-semibold uppercase tracking-[0.24em] text-neon-red">Auto-calculated</div>
        <p className="text-sm text-fog">
          Winning fill: {sortedByLikes[0] ? `@${sortedByLikes[0].playerName}` : "none"}. Ratio’d fill:{" "}
          {sortedByLikes[sortedByLikes.length - 1] ? `@${sortedByLikes[sortedByLikes.length - 1].playerName}` : "none"}.
        </p>
      </div>

      <div className="rounded-[2rem] border border-white/10 bg-panel p-5 shadow-glass backdrop-blur">
        <div className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-neon-pink">Bonus laugh point</div>
        <div className="grid gap-3">
          <button
            type="button"
            onClick={() => setBonusReplyId("")}
            className={`rounded-3xl border px-4 py-3 text-left transition ${
              bonusReplyId === ""
                ? "border-neon-pink/40 bg-neon-pink/10"
                : "border-white/10 bg-white/5 hover:border-white/20"
            }`}
          >
            No bonus
          </button>
          {replies.map((reply) => (
            <button
              key={`bonus-${reply.id}`}
              type="button"
              onClick={() => setBonusReplyId(reply.id)}
              className={`rounded-3xl border px-4 py-4 text-left transition ${
                bonusReplyId === reply.id
                  ? "border-neon-pink/40 bg-neon-pink/10"
                  : "border-white/10 bg-white/5 hover:border-white/20"
              }`}
            >
              <div className="text-xs uppercase tracking-[0.24em] text-fog">@{reply.playerName}</div>
              <div className="mt-2 text-white">{reply.text}</div>
            </button>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={submitNow}
        disabled={!canSubmit}
        className="w-full rounded-3xl border border-neon-pink/30 bg-gradient-to-r from-neon-pink to-neon-purple px-5 py-4 font-display text-base font-black uppercase tracking-[0.16em] text-white shadow-hot disabled:cursor-not-allowed disabled:opacity-40"
      >
        Lock Voting Early
      </button>
    </div>
  );
}
