interface ReplyCardHandProps {
  cards: string[];
  onPick: (text: string) => void;
}

export function ReplyCardHand({ cards, onPick }: ReplyCardHandProps) {
  return (
    <div className="grid gap-3">
      {cards.map((card, index) => (
        <button
          key={`${card}-${index}`}
          type="button"
          onClick={() => onPick(card)}
          className="rounded-3xl border border-white/10 bg-white/5 px-4 py-4 text-left text-sm text-white transition hover:border-neon-blue/40 hover:bg-neon-blue/10"
        >
          {card}
        </button>
      ))}
    </div>
  );
}
