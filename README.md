# Ratio’d After Dark

Post. Reply. Get Cooked.

Ratio’d After Dark is a dark-mode-only local party game built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, and LocalStorage. It plays like fake social media chaos mixed with Cards Against Humanity: one player becomes the Main Character, everyone else submits fake replies or community notes, the group votes, points are awarded, and the worst line gets ratio’d.

## Features

- Splash, setup, mode select, round, reply, reveal, voting, results, chaos, and end-game screens
- Six game modes: Roast Feed, Community Notes, Quote Tweet Battle, Cancelled Mode, Cursed Timeline, Laugh Challenge
- LocalStorage persistence for saved game state and settings
- 80 fake tweet prompts
- 120 reply cards
- 30 community notes cards
- 20 chaos cards
- Tailwind-powered neon glass UI with Framer Motion transitions
- Capacitor config included for iOS packaging later in Xcode

## Scripts

- `npm install`
- `npm run dev`
- `npm run build`
- `npm run preview`

## Local Development

1. `npm install`
2. `npm run dev`
3. Open the local Vite URL shown in the terminal

## iOS / Capacitor Setup

1. `npm install`
2. `npm run dev`
3. `npm run build`
4. `npm install @capacitor/core @capacitor/cli @capacitor/ios`
5. `npx cap init "Ratio’d After Dark" com.yourname.ratiodafterdark --web-dir=dist`
6. `npx cap add ios`
7. `npx cap sync ios`
8. `npx cap open ios`

The included [`capacitor.config.ts`](/Users/nikitapakhomov/ratiod-after-dark/capacitor.config.ts) is already set to:

- `appName: Ratio’d After Dark`
- `appId: com.yourname.ratiodafterdark`
- `webDir: dist`

## App Store Safety Notes

The humor is intentionally edgy and internet-chaotic, but the content is written to avoid hate speech, slurs, or jokes targeting protected groups. The card pools focus on self-roasts, fake crimes, terrible decision-making, dating chaos, and cursed group chat behavior.

## Project Structure

- [`src/App.tsx`](/Users/nikitapakhomov/ratiod-after-dark/src/App.tsx): app flow and state machine
- [`src/components`](/Users/nikitapakhomov/ratiod-after-dark/src/components): UI components
- [`src/data/gameContent.ts`](/Users/nikitapakhomov/ratiod-after-dark/src/data/gameContent.ts): prompts, cards, chaos deck, titles, modes
- [`src/lib/game.ts`](/Users/nikitapakhomov/ratiod-after-dark/src/lib/game.ts): round creation, scoring, chaos, deck rotation
- [`src/lib/storage.ts`](/Users/nikitapakhomov/ratiod-after-dark/src/lib/storage.ts): LocalStorage helpers
# Party-App
