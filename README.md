# QuizBuddy

A daily general-knowledge quiz app for Android, iOS, and web. Answer a few questions each day to build your knowledge — no account needed, everything stays on your device.

## Features

- Daily quiz questions with push notification reminders
- Multiple-choice with instant correct/wrong feedback
- Practice mode for unlimited question sessions
- Bilingual: German and English
- 50+ built-in German questions; live English questions from Open Trivia DB
- Regional question weighting (Austria, Germany, Switzerland)
- Statistics: accuracy, history, streaks
- Share stats and invite friends (WhatsApp + native share)
- Email reminders for the web version (via EmailJS)
- Configurable daily goal and notification schedule (native time picker)
- Responsive design: phone, tablet, and desktop

## Prerequisites

- **Node.js** 18+ — [download here](https://nodejs.org/)
- **Expo Go** app on your phone — free from App Store / Google Play

## Quick Start

```bash
npm install
npm start
```

Then scan the QR code with Expo Go, or press `w` for web, `a` for Android emulator, `i` for iOS simulator.

## Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start Expo dev server |
| `npm run android` | Open on Android emulator |
| `npm run ios` | Open on iOS simulator |
| `npm run web` | Open in browser |
| `npm test` | Run unit tests |
| `npm run test:watch` | Tests in watch mode |
| `npm run test:coverage` | Tests with coverage report |
| `npm run build:web` | Build static site to `dist/` |
| `npm run deploy:netlify` | Build and deploy to Netlify |

## Tech Stack

- React Native + Expo SDK 53
- TypeScript
- react-native-paper (Material Design 3)
- react-native-paper-dates (time picker)
- AsyncStorage (on-device persistence)
- expo-notifications (push reminders)
- EmailJS (web email reminders)
- Open Trivia DB (public API)

## Documentation

- [ARCHITECTURE.md](ARCHITECTURE.md) — project structure and data flow
- [FEATURES.md](FEATURES.md) — feature list and roadmap
- [DEPLOYMENT.md](DEPLOYMENT.md) — testing and Netlify deployment
- [RELEASE.md](RELEASE.md) — app store publishing (Android, iOS, web)

## Notes

- Push notifications are mobile-only; the web version uses email reminders instead
- Ads are prepared but disabled by default (`src/config/ads.ts`)
- All data stays on-device — nothing is sent to any server except trivia API requests and optional EmailJS calls

