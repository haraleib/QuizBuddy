# QuizBuddy

A daily general knowledge quiz app for Android & iOS. Answer a few questions each day to improve your Allgemeinwissen. No account needed — everything stays on your device.

## What It Does

- Shows you quiz questions throughout the day (configurable how many)
- Sends push notifications to remind you
- Tracks your correct/wrong answers and shows stats
- Supports German and English
- Works offline with 50+ built-in questions; fetches fresh English questions from Open Trivia DB when online

## Prerequisites

- **Node.js** 18 or newer — [download here](https://nodejs.org/)
- **Expo Go** app on your phone — free from App Store / Google Play
- A Mac, Windows, or Linux computer

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm start
```

This opens Expo DevTools in your terminal. From there:

- **Phone**: Scan the QR code with Expo Go
- **Android Emulator**: Press `a` in the terminal
- **iOS Simulator** (Mac only): Press `i` in the terminal
- **Web browser**: Press `w` in the terminal

## Other Commands

| Command | What it does |
|---------|-------------|
| `npm start` | Start Expo dev server |
| `npm run android` | Open on Android emulator |
| `npm run ios` | Open on iOS simulator |
| `npm run web` | Open in browser |
| `npm test` | Run unit tests |

## Project Structure

See [ARCHITECTURE.md](ARCHITECTURE.md) for a full overview. The short version:

```
App.tsx              → App entry point
src/screens/         → HomeScreen, SummaryScreen, SettingsScreen, OnboardingScreen
src/services/        → Quiz engine, storage, notifications
src/data/            → Built-in question dataset (German)
```

## Tech Stack

- React Native + Expo (SDK 49)
- TypeScript
- react-native-paper (Material Design UI)
- AsyncStorage (local data — no backend)
- expo-notifications (push reminders)
- Open Trivia DB (free public API for English questions)

## First Launch

On first open, QuizBuddy asks you to pick your country and language. You can change both later in Settings.

## Notes

- Notifications may not work in the web browser — mobile is the main target
- Ads are prepared but **disabled by default** (see `src/config/ads.ts`)
- All data stays on your device. Nothing is sent to any server except the trivia API request

## Hinweise für Browser

- Expo Web funktioniert, aber `expo-notifications` unterstützt möglicherweise nicht alle Browser-Notification-APIs.
- Benachrichtigungen in Web: aktuell keine Scheduling-Unterstützung (möglich als Erweiterungsaufgabe)

## Weiterentwicklungen

- Verschiedene Kategorien/Schwierigkeit auswählbar
- Sprach-Switch / i18next (Deutsch/Englisch)
- Modell mit 'Fragen pro Tag' Limit und eines per datum zurücksetzen
- Visualisierung (Chart, Verlauf)

## Know-how

- Datenpersistenz: `src/services/storage.ts` (AsyncStorage)
- API: `src/services/quiz.ts` (Open Trivia + Offline fallback)
- Benachrichtigung: `src/services/notifications.ts` (repeating triggers)

