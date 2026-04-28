import { chaosCards, communityNotesCards, gameModes, replyCards, tweetPrompts } from "../data/gameContent";
import type {
  ChaosCard,
  CompletedRound,
  DeckState,
  GameState,
  Player,
  PlayMode,
  ResponseKind,
  RoundReply,
  RoundState,
  Settings
} from "../types";

export const defaultSettings: Settings = {
  targetScore: 8,
  maxRounds: 8,
  timerSeconds: 30,
  enableTimer: true,
  chaosEvery: 3,
  animations: true
};

export function uid(prefix: string): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }
  return copy;
}

function rotateOrReset<T extends { id: string }>(
  deck: T[],
  usedIds: string[],
  count = 1
): { items: T[]; usedIds: string[] } {
  const available = deck.filter((item) => !usedIds.includes(item.id));
  const pool = available.length >= count ? available : deck;
  const nextItems = shuffle(pool).slice(0, count);
  const nextUsed = pool === deck ? nextItems.map((item) => item.id) : [...usedIds, ...nextItems.map((item) => item.id)];
  return { items: nextItems, usedIds: nextUsed };
}

function getMode(modeId: string) {
  return gameModes.find((mode) => mode.id === modeId) ?? gameModes[0];
}

function getChaos(chaosId: string | null): ChaosCard | undefined {
  return chaosCards.find((card) => card.id === chaosId);
}

function getResponseKind(modeId: string, chaosId: string | null): ResponseKind {
  const chaos = getChaos(chaosId);
  if (chaos?.effect === "community-note") {
    return "community-note";
  }
  if (chaos?.effect === "pile-on") {
    return "pile-on";
  }
  return getMode(modeId).responseKind;
}

export function createPlayers(names: string[]): Player[] {
  return names.map((name) => ({
    id: uid("player"),
    name,
    score: 0,
    wins: 0,
    ratioCount: 0,
    laughsCaused: 0,
    bonusAwards: 0
  }));
}

export function createEmptyState(settings: Settings): GameState {
  return {
    screen: "splash",
    playMode: "pass-phone",
    players: [],
    playerOrder: [],
    selectedModeId: null,
    settings,
    deckState: {
      usedPromptIds: [],
      usedReplyIds: [],
      usedNoteIds: [],
      usedChaosIds: []
    },
    currentRound: null,
    rounds: [],
    pendingChaosCardId: null,
    activeChaosCardId: null
  };
}

export function startLobby(players: Player[], playMode: PlayMode, settings: Settings): GameState {
  return createRound(
    {
      ...createEmptyState(settings),
      screen: "round",
      playMode,
      players,
      playerOrder: shuffle(players.map((player) => player.id)),
      selectedModeId: gameModes[0].id
    },
    gameModes[0].id
  );
}

export function createRound(state: GameState, modeId: string): GameState {
  const roundNumber = state.rounds.length + 1;
  const mainCharacterId = state.playerOrder[(roundNumber - 1) % state.playerOrder.length];
  const { items: promptItems, usedIds: usedPromptIds } = rotateOrReset(tweetPrompts, state.deckState.usedPromptIds, 3);
  const responseKind = getResponseKind(modeId, state.activeChaosCardId);
  const responders = state.players.filter((player) => player.id !== mainCharacterId);

  const handsByPlayerId: Record<string, string[]> = {};
  let usedReplyIds = state.deckState.usedReplyIds;
  let usedNoteIds = state.deckState.usedNoteIds;

  responders.forEach((player) => {
    const deck = responseKind === "community-note" ? communityNotesCards : replyCards;
    const rotation = rotateOrReset(
      deck,
      responseKind === "community-note" ? usedNoteIds : usedReplyIds,
      5
    );

    handsByPlayerId[player.id] = rotation.items.map((item) => item.text);
    if (responseKind === "community-note") {
      usedNoteIds = rotation.usedIds;
    } else {
      usedReplyIds = rotation.usedIds;
    }
  });

  const currentRound: RoundState = {
    id: uid("round"),
    roundNumber,
    modeId,
    mainCharacterId,
    promptId: null,
    promptText: "",
    promptChoices: promptItems,
    responseKind,
    chaosCardId: state.activeChaosCardId ?? undefined,
    replies: [],
    submissionOrder: shuffle(responders.map((player) => player.id)),
    submissionIndex: 0,
    handsByPlayerId
  };

  return {
    ...state,
    screen: "round",
    selectedModeId: modeId,
    currentRound,
    deckState: {
      ...state.deckState,
      usedPromptIds,
      usedReplyIds,
      usedNoteIds
    }
  };
}

export function choosePrompt(state: GameState, promptId: string): GameState {
  if (!state.currentRound) {
    return state;
  }

  const { currentRound } = state;
  const mainCharacter = state.players.find((player) => player.id === currentRound.mainCharacterId);
  const prompt = currentRound.promptChoices.find((entry) => entry.id === promptId);

  if (!prompt) {
    return state;
  }

  return {
    ...state,
    screen: "reply",
    currentRound: {
      ...currentRound,
      promptId: prompt.id,
      promptText: `${mainCharacter?.name ?? "Main Character"}: ${prompt.text}`
    }
  };
}

export function rerollPromptChoices(state: GameState): GameState {
  if (!state.currentRound) {
    return state;
  }

  const { currentRound } = state;

  const { items, usedIds } = rotateOrReset(tweetPrompts, state.deckState.usedPromptIds, 3);

  return {
    ...state,
    currentRound: {
      ...currentRound,
      promptChoices: items
    },
    deckState: {
      ...state.deckState,
      usedPromptIds: usedIds
    }
  };
}

export function submitReply(
  state: GameState,
  text: string,
  source: "typed" | "card"
): GameState {
  if (!state.currentRound) {
    return state;
  }

  const playerId = state.currentRound.submissionOrder[state.currentRound.submissionIndex];
  const player = state.players.find((entry) => entry.id === playerId);

  const reply: RoundReply = {
    id: uid("reply"),
    playerId,
    playerName: player?.name ?? "Anonymous Goblin",
    text,
    likes: Math.floor(Math.random() * 180) + 20,
    source
  };

  const nextIndex = state.currentRound.submissionIndex + 1;
  const isDone = nextIndex >= state.currentRound.submissionOrder.length;

  return {
    ...state,
    screen: isDone ? "vote" : "reply",
    currentRound: {
      ...state.currentRound,
      replies: [...state.currentRound.replies, reply],
      submissionIndex: nextIndex
    }
  };
}

export function scoreRound(
  state: GameState,
  funniestReplyId: string,
  worstReplyId: string,
  bonusReplyId?: string,
  likesByReplyId?: Record<string, number>
): GameState {
  if (!state.currentRound) {
    return state;
  }

  const chaos = getChaos(state.activeChaosCardId);
  const funniestReply = state.currentRound.replies.find((reply) => reply.id === funniestReplyId);
  const worstReply = state.currentRound.replies.find((reply) => reply.id === worstReplyId);
  const bonusReply = bonusReplyId ? state.currentRound.replies.find((reply) => reply.id === bonusReplyId) : undefined;

  const winnerPoints = chaos?.effect === "double-points" ? 4 : 2;
  const bonusPoints = chaos?.title === "Main Character Meltdown" ? 2 : 1;
  const penalty = chaos?.effect === "penalty" ? -1 : 0;

  const players = state.players.map((player) => {
    let next = { ...player };

    if (player.id === funniestReply?.playerId) {
      next.score += winnerPoints;
      next.wins += 1;
      next.laughsCaused += 2;
    }

    if (player.id === bonusReply?.playerId) {
      next.score += bonusPoints;
      next.bonusAwards += 1;
      next.laughsCaused += 1;
    }

    if (player.id === worstReply?.playerId) {
      next.score = Math.max(0, next.score + penalty);
      next.ratioCount += 1;
    }

    return next;
  });

  const replies = state.currentRound.replies.map((reply) => ({
    ...reply,
    likes: reply.likes + (likesByReplyId?.[reply.id] ?? 0)
  }));

  const completedRound: CompletedRound = {
    id: state.currentRound.id,
    roundNumber: state.currentRound.roundNumber,
    modeId: state.currentRound.modeId,
    mainCharacterId: state.currentRound.mainCharacterId,
    promptText: state.currentRound.promptText,
    chaosCardId: state.currentRound.chaosCardId,
    replies,
    funniestReplyId,
    worstReplyId,
    bonusReplyId
  };

  return {
    ...state,
    screen: "results",
    players,
    rounds: [...state.rounds, completedRound],
    currentRound: {
      ...state.currentRound,
      replies
    }
  };
}

export function prepareNextStep(state: GameState): GameState {
  const hasWinner = state.players.some((player) => player.score >= state.settings.targetScore);
  const reachedRoundCap = state.rounds.length >= state.settings.maxRounds;

  if (hasWinner || reachedRoundCap) {
    return {
      ...state,
      screen: "end",
      currentRound: null,
      activeChaosCardId: null,
      pendingChaosCardId: null
    };
  }

  const shouldTriggerChaos = state.rounds.length > 0 && state.rounds.length % state.settings.chaosEvery === 0;

  if (shouldTriggerChaos) {
    const { items, usedIds } = rotateOrReset(chaosCards, state.deckState.usedChaosIds);
    return {
      ...state,
      screen: "chaos",
      currentRound: null,
      pendingChaosCardId: items[0].id,
      activeChaosCardId: null,
      deckState: {
        ...state.deckState,
        usedChaosIds: usedIds
      }
    };
  }

  return createRound(
    {
      ...state,
      currentRound: null,
      activeChaosCardId: null
    },
    state.selectedModeId ?? gameModes[0].id
  );
}

export function unleashChaos(state: GameState): GameState {
  return createRound(
    {
      ...state,
      screen: "round",
      activeChaosCardId: state.pendingChaosCardId,
      pendingChaosCardId: null
    },
    state.selectedModeId ?? gameModes[0].id
  );
}

export function getCurrentChaos(state: GameState): ChaosCard | undefined {
  return getChaos(state.pendingChaosCardId ?? state.activeChaosCardId);
}

export function getLeaders(players: Player[]): Player[] {
  return [...players].sort((left, right) => {
    if (right.score !== left.score) {
      return right.score - left.score;
    }
    return right.wins - left.wins;
  });
}

export function getRoundResults(state: GameState) {
  const latest = state.rounds[state.rounds.length - 1];
  if (!latest) {
    return null;
  }

  return {
    round: latest,
    funniestReply: latest.replies.find((reply) => reply.id === latest.funniestReplyId),
    worstReply: latest.replies.find((reply) => reply.id === latest.worstReplyId),
    bonusReply: latest.bonusReplyId ? latest.replies.find((reply) => reply.id === latest.bonusReplyId) : undefined
  };
}
