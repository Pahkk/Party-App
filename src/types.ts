export type Screen =
  | "splash"
  | "setup"
  | "mode"
  | "round"
  | "reply"
  | "vote"
  | "results"
  | "chaos"
  | "end";

export type PlayMode = "pass-phone" | "local-party";
export type ResponseKind = "reply" | "community-note" | "quote" | "pile-on";

export interface Settings {
  targetScore: number;
  maxRounds: number;
  timerSeconds: number;
  enableTimer: boolean;
  chaosEvery: number;
  animations: boolean;
}

export interface Player {
  id: string;
  name: string;
  score: number;
  wins: number;
  ratioCount: number;
  laughsCaused: number;
  bonusAwards: number;
}

export interface GameMode {
  id: string;
  name: string;
  blurb: string;
  promptLabel: string;
  responseKind: ResponseKind;
}

export interface PromptCard {
  id: string;
  text: string;
}

export interface ReplyCard {
  id: string;
  text: string;
}

export interface ChaosCard {
  id: string;
  title: string;
  effect: "double-points" | "community-note" | "spotlight" | "penalty" | "pile-on";
  description: string;
}

export interface RoundReply {
  id: string;
  playerId: string;
  playerName: string;
  text: string;
  likes: number;
  source: "typed" | "card";
}

export interface RoundState {
  id: string;
  roundNumber: number;
  modeId: string;
  mainCharacterId: string;
  promptId: string | null;
  promptText: string;
  promptChoices: PromptCard[];
  responseKind: ResponseKind;
  chaosCardId?: string;
  replies: RoundReply[];
  submissionOrder: string[];
  submissionIndex: number;
  handsByPlayerId: Record<string, string[]>;
}

export interface CompletedRound {
  id: string;
  roundNumber: number;
  modeId: string;
  mainCharacterId: string;
  promptText: string;
  chaosCardId?: string;
  replies: RoundReply[];
  funniestReplyId: string;
  worstReplyId: string;
  bonusReplyId?: string;
}

export interface DeckState {
  usedPromptIds: string[];
  usedReplyIds: string[];
  usedNoteIds: string[];
  usedChaosIds: string[];
}

export interface GameState {
  screen: Screen;
  playMode: PlayMode;
  players: Player[];
  playerOrder: string[];
  selectedModeId: string | null;
  settings: Settings;
  deckState: DeckState;
  currentRound: RoundState | null;
  rounds: CompletedRound[];
  pendingChaosCardId: string | null;
  activeChaosCardId: string | null;
}
