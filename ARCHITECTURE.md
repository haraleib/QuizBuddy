# Architecture

## Overview

QuizBuddy is a React Native (Expo) app. Everything runs on-device — no backend, no database server.

```
App.tsx                  ← Entry point, theme, notification init
│
├─ navigation/
│   └─ AppNavigator      ← Onboarding gate → Tab navigator (Quiz, Practice, Stats, Settings)
│
├─ screens/
│   ├─ OnboardingScreen   ← First-launch: country, language
│   ├─ HomeScreen         ← Daily quiz card: question + answer buttons
│   ├─ PracticeScreen     ← Unlimited practice mode (no stats)
│   ├─ SummaryScreen      ← Stats: correct/wrong/accuracy + history, share, reset
│   └─ SettingsScreen     ← Daily goal, time picker, language, country, mix, email reminders
│
├─ services/
│   ├─ quiz.ts            ← Fetches questions (API or local), evaluates answers
│   ├─ storage.ts         ← AsyncStorage wrapper (stats, settings, onboarding)
│   ├─ notifications.ts   ← Schedules daily push reminders (mobile only)
│   ├─ sharing.ts         ← Share stats / invite friends (native Share API + WhatsApp)
│   ├─ email.ts           ← EmailJS wrapper for web email reminders
│   └─ adInterstitial.ts  ← Interstitial ad helper (disabled by default)
│
├─ data/
│   └─ questions.ts       ← ~50 curated German questions (offline dataset)
│
├─ components/
│   └─ AdBanner.tsx       ← Banner ad component (disabled by default)
│
├─ config/
│   ├─ ads.ts             ← Ad unit IDs and ADS_ENABLED flag
│   └─ features.ts        ← Feature flags (reset stats, email notifications, EmailJS config)
│
├─ utils/
│   └─ responsive.ts      ← useResponsiveLayout() hook (phone/tablet/desktop breakpoints)
│
└─ types.ts               ← TypeScript interfaces (Question, StatsEntry, UserSettings, etc.)
```

## Data Flow

1. **App start** → load settings from AsyncStorage → schedule notifications
2. **Question fetch** → English: Open Trivia DB API (8s timeout, HTTPS) → fallback to local. German: local dataset with region weighting.
3. **Answer** → evaluate → save StatsEntry to AsyncStorage → update UI
4. **Notification tap** → opens app → loads next question

## Storage

All data in `AsyncStorage` (on-device, unencrypted key-value — acceptable for non-sensitive quiz data):
- `@quizbuddy:stats` — array of StatsEntry (capped at 500)
- `@quizbuddy:settings` — UserSettings JSON
- `@quizbuddy:onboarding` — completion status

## Key Decisions

- **No backend** — all local, privacy-first
- **Fisher-Yates shuffle** for answer randomization (unbiased)
- **API response validation** — malformed responses rejected, never crash
- **Ads disabled by default** (`ADS_ENABLED = false`) — flip flag for production
- **Bilingual** — DE/EN based on user choice, not device locale
- **Web email reminders** — via EmailJS (since expo-notifications doesn't support web scheduling)
- **Security headers** — CSP, X-Frame-Options, etc. configured in `netlify.toml` for web deployment
