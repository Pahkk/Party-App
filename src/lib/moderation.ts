const bannedWords = [
  "fuck",
  "fucking",
  "shit",
  "bitch",
  "asshole",
  "dick",
  "bastard",
  "cunt",
  "pussy",
  "motherfucker"
];

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function containsBadWords(value: string): boolean {
  const normalized = normalizeText(value);
  return bannedWords.some((word) => {
    const pattern = new RegExp(`\\b${word}\\b`, "i");
    return pattern.test(normalized);
  });
}

export function getModerationError(kind: "name" | "reply"): string {
  return kind === "name"
    ? "Pick a cleaner player name."
    : "Typed replies cannot include profanity.";
}
