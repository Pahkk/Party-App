import type { GameState, Settings } from "../types";

const GAME_KEY = "ratiod-after-dark.game";
const SETTINGS_KEY = "ratiod-after-dark.settings";

export function loadGame(): GameState | null {
  try {
    const raw = window.localStorage.getItem(GAME_KEY);
    return raw ? (JSON.parse(raw) as GameState) : null;
  } catch {
    return null;
  }
}

export function saveGame(state: GameState): void {
  window.localStorage.setItem(GAME_KEY, JSON.stringify(state));
}

export function clearGame(): void {
  window.localStorage.removeItem(GAME_KEY);
}

export function loadSettings(): Settings | null {
  try {
    const raw = window.localStorage.getItem(SETTINGS_KEY);
    return raw ? (JSON.parse(raw) as Settings) : null;
  } catch {
    return null;
  }
}

export function saveSettings(settings: Settings): void {
  window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}
