export function normalizeWordCount(value: string): string[] {
  return value
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

export function countPromptBlanks(prompt: string): number {
  const matches = prompt.match(/____/g);
  return matches?.length ?? 0;
}

export function hasValidFillWordCount(prompt: string, fill: string): boolean {
  const expected = countPromptBlanks(prompt);
  return normalizeWordCount(fill).length === expected;
}

export function applyFillToPrompt(prompt: string, fill: string): string {
  const words = normalizeWordCount(fill);
  if (words.length !== countPromptBlanks(prompt)) {
    return prompt;
  }

  let next = prompt;
  words.forEach((word) => {
    next = next.replace("____", word);
  });
  return next;
}
