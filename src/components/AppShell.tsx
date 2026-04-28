import { motion } from "framer-motion";
import type { Player } from "../types";

interface AppShellProps {
  children: React.ReactNode;
  onOpenSettings: () => void;
  onEndGame?: () => void;
  title?: string;
  subtitle?: string;
  players?: Player[];
}

export function AppShell({ children, onOpenSettings, onEndGame, title, subtitle, players }: AppShellProps) {
  return (
    <div className="min-h-screen bg-stage text-white">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(255,226,161,0.34),transparent_18%),linear-gradient(90deg,rgba(84,11,18,0.95)_0%,rgba(121,18,25,0.98)_18%,rgba(25,11,13,1)_34%,rgba(22,10,12,1)_66%,rgba(121,18,25,0.98)_82%,rgba(84,11,18,0.95)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#1b100e] to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-[#120908]" />
        <div className="absolute bottom-24 left-[8%] h-28 w-[84%] rounded-t-[100%] bg-[#22110d]/90 blur-md" />
        <div className="absolute inset-x-[12%] top-0 h-[65vh] rounded-b-[50%] bg-gradient-to-b from-[#ffe2a1]/18 via-[#ffb347]/8 to-transparent blur-2xl" />
      </div>

      <div className="relative mx-auto flex min-h-screen w-full max-w-md flex-col px-4 pb-8 pt-5">
        <header className="mb-4 flex items-start justify-between">
          <div>
            <div className="text-[0.65rem] uppercase tracking-[0.32em] text-neon-blue/80">Open mic chaos</div>
            {title ? <h1 className="font-display text-2xl font-black tracking-tight text-white">{title}</h1> : null}
            {subtitle ? <p className="mt-1 max-w-xs text-sm text-fog">{subtitle}</p> : null}
          </div>
          <div className="flex gap-2">
            {onEndGame ? (
              <button
                type="button"
                onClick={onEndGame}
                className="rounded-full border border-neon-red/30 bg-neon-red/10 px-3 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-neon-red transition hover:border-neon-red/50 hover:text-white"
              >
                End Game
              </button>
            ) : null}
            <button
              type="button"
              onClick={onOpenSettings}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-fog transition hover:border-neon-blue/40 hover:text-white"
            >
              Settings
            </button>
          </div>
        </header>

        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
