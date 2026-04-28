import { useEffect, useState } from "react";
import { applyFillToPrompt, countPromptBlanks, hasValidFillWordCount, normalizeWordCount } from "../lib/fillBlanks";
import { containsBadWords, getModerationError } from "../lib/moderation";
import type { ResponseKind } from "../types";

interface ReplyComposerProps {
  playerName: string;
  promptText: string;
  cards: string[];
  responseKind: ResponseKind;
  timerSeconds: number;
  enableTimer: boolean;
  onSubmit: (text: string, source: "typed" | "card") => void;
}

const labels: Record<ResponseKind, { title: string; placeholder: string }> = {
  reply: {
    title: "Fill the blank",
    placeholder: "Type exactly 2 words..."
  },
  "community-note": {
    title: "Write fake context",
    placeholder: "Readers added context: user once bought crypto from a comment section..."
  },
  quote: {
    title: "Write a quote tweet",
    placeholder: "Add dramatic public disgust..."
  },
  "pile-on": {
    title: "Pile on",
    placeholder: "Act like the timeline just smelled blood..."
  }
};

export function ReplyComposer({
  playerName,
  promptText,
  cards,
  responseKind,
  timerSeconds,
  enableTimer,
  onSubmit
}: ReplyComposerProps) {
  const [text, setText] = useState("");
  const [secondsLeft, setSecondsLeft] = useState(timerSeconds);
  const [error, setError] = useState("");
  const requiredWords = countPromptBlanks(promptText);

  useEffect(() => {
    setText("");
    setSecondsLeft(timerSeconds);
    setError("");
  }, [playerName, timerSeconds]);

  useEffect(() => {
    if (!enableTimer || secondsLeft <= 0) {
      return;
    }

    const timeout = window.setTimeout(() => setSecondsLeft((current) => current - 1), 1000);
    return () => window.clearTimeout(timeout);
  }, [enableTimer, secondsLeft]);

  useEffect(() => {
    if (!enableTimer || secondsLeft !== 0) {
      return;
    }

    const trimmed = text.trim();
    if (trimmed && hasValidFillWordCount(promptText, trimmed) && !containsBadWords(trimmed)) {
      onSubmit(trimmed, "typed");
      return;
    }

    if (cards[0]) {
      const fallbackWords = normalizeWordCount(cards[0]).slice(0, requiredWords).join(" ");
      if (fallbackWords) {
        onSubmit(fallbackWords, "card");
      }
    }
  }, [cards, enableTimer, onSubmit, promptText, requiredWords, secondsLeft, text]);

  function submitTypedReply() {
    const trimmed = text.trim();
    if (!trimmed) {
      return;
    }
    if (!hasValidFillWordCount(promptText, trimmed)) {
      setError(`Use exactly ${requiredWords} ${requiredWords === 1 ? "word" : "words"}.`);
      return;
    }
    if (containsBadWords(trimmed)) {
      setError(getModerationError("reply"));
      return;
    }
    setError("");
    onSubmit(trimmed, "typed");
  }

  const label = labels[responseKind];

  return (
    <div className="space-y-4">
      <div className="rounded-[2rem] border border-white/10 bg-panel p-5 shadow-glass backdrop-blur">
        <div className="mb-2 flex items-center justify-between">
          <div>
            <div className="text-[0.65rem] uppercase tracking-[0.3em] text-neon-pink">Anonymous turn</div>
            <div className="text-xl font-bold text-white">{playerName}</div>
          </div>
          {enableTimer ? (
            <div className="rounded-full border border-neon-blue/30 bg-neon-blue/10 px-3 py-2 text-sm font-semibold text-neon-blue">
              {secondsLeft}s
            </div>
          ) : null}
        </div>
        <h3 className="font-display text-2xl font-black uppercase text-white">{label.title}</h3>
        <div className="mt-4 rounded-3xl border border-white/10 bg-black/25 p-4">
          <div className="text-xs uppercase tracking-[0.24em] text-fog">Post preview</div>
          <div className="mt-2 text-lg font-semibold text-white">
            {text.trim() && hasValidFillWordCount(promptText, text.trim()) ? applyFillToPrompt(promptText, text.trim()) : promptText}
          </div>
        </div>
        <textarea
          value={text}
          onChange={(event) => {
            setText(event.target.value);
            if (error) {
              setError("");
            }
          }}
          maxLength={180}
          placeholder={label.placeholder}
          className="mt-4 h-32 w-full rounded-3xl border border-white/10 bg-black/30 px-4 py-4 text-base text-white outline-none placeholder:text-fog/60 focus:border-neon-blue/40"
        />
        <p className="mt-2 text-xs text-fog">Use exactly {requiredWords} {requiredWords === 1 ? "word" : "words"}.</p>
        {error ? <p className="mt-3 text-sm text-neon-red">{error}</p> : null}
        <button
          type="button"
          onClick={submitTypedReply}
          disabled={!text.trim()}
          className="mt-4 w-full rounded-3xl border border-neon-pink/30 bg-gradient-to-r from-neon-pink to-neon-purple px-5 py-4 font-display text-base font-black uppercase tracking-[0.16em] text-white shadow-hot disabled:cursor-not-allowed disabled:opacity-40"
        >
          Submit Reply
        </button>
      </div>
    </div>
  );
}
