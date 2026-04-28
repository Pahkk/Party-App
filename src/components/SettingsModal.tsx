import type { Settings } from "../types";

interface SettingsModalProps {
  isOpen: boolean;
  settings: Settings;
  onClose: () => void;
  onChange: (settings: Settings) => void;
}

export function SettingsModal({ isOpen, settings, onClose, onChange }: SettingsModalProps) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4">
      <div className="w-full max-w-md rounded-t-[2rem] border border-white/10 bg-[#090b15] p-5 shadow-glass">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <div className="text-[0.65rem] uppercase tracking-[0.3em] text-neon-blue">Settings</div>
            <div className="text-2xl font-black uppercase text-white">Game rules</div>
          </div>
          <button type="button" onClick={onClose} className="text-sm text-fog">
            Close
          </button>
        </div>

        <div className="space-y-4 text-sm">
          <label className="block">
            <div className="mb-2 text-fog">Target score</div>
            <input
              type="range"
              min="4"
              max="15"
              value={settings.targetScore}
              onChange={(event) => onChange({ ...settings, targetScore: Number(event.target.value) })}
              className="w-full"
            />
            <div className="mt-1 text-white">{settings.targetScore} points</div>
          </label>

          <label className="block">
            <div className="mb-2 text-fog">Max rounds</div>
            <input
              type="range"
              min="4"
              max="12"
              value={settings.maxRounds}
              onChange={(event) => onChange({ ...settings, maxRounds: Number(event.target.value) })}
              className="w-full"
            />
            <div className="mt-1 text-white">{settings.maxRounds} rounds</div>
          </label>

          <label className="block">
            <div className="mb-2 text-fog">Timer seconds</div>
            <input
              type="range"
              min="10"
              max="60"
              step="5"
              value={settings.timerSeconds}
              onChange={(event) => onChange({ ...settings, timerSeconds: Number(event.target.value) })}
              className="w-full"
            />
            <div className="mt-1 text-white">{settings.timerSeconds}s</div>
          </label>

          <label className="flex items-center justify-between rounded-3xl border border-white/10 bg-white/5 px-4 py-3">
            <span className="text-white">Enable round timer</span>
            <input
              type="checkbox"
              checked={settings.enableTimer}
              onChange={(event) => onChange({ ...settings, enableTimer: event.target.checked })}
            />
          </label>

          <label className="flex items-center justify-between rounded-3xl border border-white/10 bg-white/5 px-4 py-3">
            <span className="text-white">Animations</span>
            <input
              type="checkbox"
              checked={settings.animations}
              onChange={(event) => onChange({ ...settings, animations: event.target.checked })}
            />
          </label>
        </div>
      </div>
    </div>
  );
}
