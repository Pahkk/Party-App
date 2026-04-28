import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { AppShell } from "./components/AppShell";
import { ChaosCard } from "./components/ChaosCard";
import { EndGame } from "./components/EndGame";
import { ModeSelect } from "./components/ModeSelect";
import { PlayerSetup } from "./components/PlayerSetup";
import { ReplyComposer } from "./components/ReplyComposer";
import { Scoreboard } from "./components/Scoreboard";
import { SettingsModal } from "./components/SettingsModal";
import { SplashScreen } from "./components/SplashScreen";
import { ThreadReveal } from "./components/ThreadReveal";
import { TweetCard } from "./components/TweetCard";
import { VotePanel } from "./components/VotePanel";
import { gameModes } from "./data/gameContent";
import {
  choosePrompt,
  createEmptyState,
  createPlayers,
  createRound,
  defaultSettings,
  getCurrentChaos,
  getLeaders,
  getRoundResults,
  prepareNextStep,
  rerollPromptChoices,
  scoreRound,
  startLobby,
  submitReply,
  unleashChaos
} from "./lib/game";
import { clearGame, loadGame, loadSettings, saveGame, saveSettings } from "./lib/storage";
import type { GameState, Settings } from "./types";

function getModeName(modeId: string | null): string {
  return gameModes.find((mode) => mode.id === modeId)?.name ?? "Local Game";
}

export default function App() {
  const [settings, setSettings] = useState<Settings>(() => loadSettings() ?? defaultSettings);
  const [state, setState] = useState<GameState>(() => loadGame() ?? createEmptyState(settings));
  const [showSettings, setShowSettings] = useState(false);
  const [transitionMessage, setTransitionMessage] = useState<string | null>(null);

  useEffect(() => {
    saveSettings(settings);
  }, [settings]);

  useEffect(() => {
    setState((current) => ({ ...current, settings }));
  }, [settings]);

  useEffect(() => {
    saveGame(state);
  }, [state]);

  const currentRound = state.currentRound;
  const currentModeName = getModeName(state.selectedModeId);
  const mainCharacter = currentRound
    ? state.players.find((player) => player.id === currentRound.mainCharacterId)
    : undefined;
  const currentResponderId = currentRound?.submissionOrder[currentRound.submissionIndex];
  const currentResponder = state.players.find((player) => player.id === currentResponderId);
  const chaosCard = getCurrentChaos(state);
  const results = getRoundResults(state);

  function resetToStart() {
    clearGame();
    setState(createEmptyState(settings));
  }

  function startNewGame(names: string[], playMode: GameState["playMode"]) {
    const players = createPlayers(names);
    setState(startLobby(players, playMode, settings));
  }

  function launchMode(modeId: string) {
    setState((current) => createRound({ ...current, selectedModeId: modeId }, modeId));
  }

  function endGameNow() {
    setState((current) => ({
      ...current,
      screen: "end",
      currentRound: null,
      pendingChaosCardId: null,
      activeChaosCardId: null
    }));
  }

  function startNextRoundTransition() {
    setTransitionMessage("Starting next round!");
    window.setTimeout(() => {
      setState((current) => prepareNextStep(current));
      setTransitionMessage(null);
    }, 1600);
  }

  function renderScreen() {
    switch (state.screen) {
      case "splash":
        return (
          <SplashScreen
            canResume={Boolean(loadGame()?.players.length)}
            onStart={() => setState((current) => ({ ...current, screen: "setup" }))}
            onResume={() => {
              const saved = loadGame();
              if (saved) {
                setState(saved);
              }
            }}
          />
        );

      case "setup":
        return <PlayerSetup onStart={startNewGame} />;

      case "mode":
        return <ModeSelect selectedModeId={state.selectedModeId} onSelect={launchMode} />;

      case "round":
        return currentRound ? (
          <div className="space-y-4">
            <div className="rounded-[2rem] border border-white/10 bg-panel p-5 shadow-glass backdrop-blur">
              <div className="mb-2 text-[0.65rem] uppercase tracking-[0.3em] text-neon-blue">Player turn</div>
              <h2 className="font-display text-3xl font-black uppercase text-white">
                {mainCharacter?.name} picks the blank post
              </h2>
              <p className="mt-2 text-sm text-fog">
                Choose one post. Everyone else fills the blank with exactly 2 words.
              </p>
            </div>

            <div className="grid gap-3">
              {currentRound.promptChoices.map((prompt) => (
                <button
                  key={prompt.id}
                  type="button"
                  onClick={() => setState((current) => choosePrompt(current, prompt.id))}
                  className="rounded-[1.8rem] border border-white/10 bg-panel p-5 text-left shadow-glass transition hover:border-neon-pink/40 hover:bg-neon-pink/10"
                >
                  <div className="text-xs uppercase tracking-[0.24em] text-neon-pink">Choose this post</div>
                  <div className="mt-2 text-lg font-semibold text-white">
                    {mainCharacter?.name}: {prompt.text}
                  </div>
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setState((current) => rerollPromptChoices(current))}
              className="w-full rounded-3xl border border-white/10 bg-white/5 px-5 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-fog"
            >
              Show 3 New Prompts
            </button>
          </div>
        ) : null;

      case "reply":
        return currentRound && currentResponder ? (
          <div className="space-y-4">
            <TweetCard
              mainCharacter={mainCharacter}
              promptText={currentRound.promptText}
              roundNumber={currentRound.roundNumber}
              responseKind={currentRound.responseKind}
              chaosLabel={chaosCard?.title}
            />
            <ReplyComposer
              key={currentResponder.id}
              playerName={currentResponder.name}
              promptText={currentRound.promptText}
              cards={currentRound.handsByPlayerId[currentResponder.id] ?? []}
              responseKind={currentRound.responseKind}
              timerSeconds={30}
              enableTimer
              onSubmit={(text, source) => setState((current) => submitReply(current, text, source))}
            />
          </div>
        ) : null;

      case "vote":
        return currentRound ? (
          <VotePanel
            promptText={currentRound.promptText}
            replies={currentRound.replies}
            onSubmit={(funniestReplyId, worstReplyId, bonusReplyId, likesByReplyId) =>
              setState((current) => scoreRound(current, funniestReplyId, worstReplyId, bonusReplyId, likesByReplyId))
            }
          />
        ) : null;

      case "results":
        return (
          <div className="space-y-4">
            <ThreadReveal
              title={`${results?.funniestReply?.playerName ?? "Nobody"} got the most likes!`}
              subtitle="The post stays up. The comments stay messy."
              promptText={results?.round.promptText ?? ""}
              mainCharacter={state.players.find((player) => player.id === results?.round.mainCharacterId)}
              replies={results?.round.replies ?? []}
              funniestReplyId={results?.round.funniestReplyId}
              worstReplyId={results?.round.worstReplyId}
            />
            <Scoreboard players={state.players} />
            <button
              type="button"
              onClick={startNextRoundTransition}
              className="w-full rounded-3xl border border-neon-pink/30 bg-gradient-to-r from-neon-pink to-neon-purple px-5 py-4 font-display text-base font-black uppercase tracking-[0.16em] text-white shadow-hot"
            >
              {state.rounds.length >= state.settings.maxRounds || getLeaders(state.players)[0]?.score >= state.settings.targetScore
                ? "See Final Results"
                : "Next Round"}
            </button>
          </div>
        );

      case "chaos":
        return <ChaosCard card={chaosCard} onContinue={() => setState((current) => unleashChaos(current))} />;

      case "end": {
        const sortedByRatio = [...state.players].sort((a, b) => b.ratioCount - a.ratioCount);
        const funniestReply =
          results?.funniestReply?.text ??
          state.rounds
            .flatMap((round) => round.replies)
            .sort((left, right) => right.likes - left.likes)[0]?.text ??
          "";

        return (
          <EndGame
            players={state.players}
            funniestReply={funniestReply}
            mostRatioed={sortedByRatio[0]}
            onNewGame={resetToStart}
          />
        );
      }

      default:
        return null;
    }
  }

  return (
    <>
      <AppShell
        onOpenSettings={() => setShowSettings(true)}
        onEndGame={state.players.length > 0 && state.screen !== "end" && state.screen !== "splash" ? endGameNow : undefined}
        title={state.screen === "splash" ? "Ratio’d After Dark" : currentModeName}
        subtitle={
          state.screen === "splash"
            ? "A stand-up stage for your worst group chat thoughts."
            : `${state.players.length || 0} players • ${state.playMode === "pass-phone" ? "pass-the-phone" : "local party"}`
        }
        players={undefined}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={state.screen}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
          >
            {renderScreen()}
          </motion.div>
        </AnimatePresence>
      </AppShell>

      <SettingsModal
        isOpen={showSettings}
        settings={settings}
        onClose={() => setShowSettings(false)}
        onChange={setSettings}
      />

      <AnimatePresence>
        {transitionMessage ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-6"
          >
            <div className="rounded-[2.2rem] border border-neon-pink/30 bg-panel px-8 py-10 text-center shadow-hot backdrop-blur">
              <div className="text-[0.65rem] uppercase tracking-[0.34em] text-neon-blue">Timeline reset</div>
              <div className="mt-3 font-display text-4xl font-black uppercase text-white">{transitionMessage}</div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
