# Architecture

## Overview

QuizBuddy is a React Native (Expo) app. Everything runs on-device — no backend, no database server.

```
App.tsx                  ← Entry point, theme, notification init
│
├─ navigation/
│   └─ AppNavigator      ← Onboarding gate → Tab navigator
│
├─ screens/
│   ├─ OnboardingScreen   ← First-launch: country, language
│   ├─ HomeScreen         ← Quiz card: question + answer buttons
│   ├─ SummaryScreen      ← Stats: correct/wrong/accuracy + history
│   └─ SettingsScreen     ← Daily goal, times, language, country, mix
│
├─ services/
│   ├─ quiz.ts            ← Fetches questions (API or local), evaluates answers
│   ├─ storage.ts         ← AsyncStorage wrapper (stats, settings, onboarding)
│   └─ notifications.ts   ← Schedules daily push reminders
│
├─ data/
│   └─ questions.ts       ← ~50 curated German questions (offline dataset)
│
├─ components/
│   ├─ AdBanner.tsx       ← Banner ad (disabled by default)
│   └─ AdInterstitial.ts  ← Interstitial ad helper
│
├─ config/
│   └─ ads.ts             ← Ad unit IDs and feature flag
│
└─ types.ts               ← TypeScript interfaces (Question, StatsEntry, UserSettings)
```

## Data Flow

1. **App start** → load settings from AsyncStorage → schedule notifications
2. **Question fetch** → English: Open Trivia DB API (8s timeout, HTTPS) → fallback to local. German: local dataset with region weighting.
3. **Answer** → evaluate → save StatsEntry to AsyncStorage → update UI
4. **Notification tap** → opens app → loads next question

## Storage

All data in `AsyncStorage` (on-device, key-value):
- `@quizbuddy:stats` — array of StatsEntry (capped at 500)
- `@quizbuddy:settings` — UserSettings JSON
- `@quizbuddy:onboarding` — completion status

## Key Decisions

- **No backend** — all local, privacy-first
- **Fisher-Yates shuffle** for answer randomization (unbiased)
- **API response validation** — malformed responses rejected, never crash
- **Ads disabled by default** (`ADS_ENABLED = false`) — flip flag for production
- **Bilingual** — DE/EN based on user choice, not device locale
