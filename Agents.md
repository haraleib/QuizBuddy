# App Agent Plan: QuizBuddy

## 1) Concept
- Name: QuizBuddy (Arbeitstitel)
- Core game: Daily Allgemeinwissensfragen, multiple-choice, optional daily language mode.
- Behavior: multiple reminders per day; on open a question appears; count correct, missed, total, timestamps.
- Tech: React Native (Expo), Web (Expo for web), TypeScript, AsyncStorage, Expo Notifications, Open Trivia DB public API fallback.

## 2) Architecture

### 2.1) App layers
- UI layer:
  - `App.tsx`: root provider, navigation, theme, settings context.
  - `HomeScreen`: shows current question + answer buttons.
  - `SummaryScreen`: shows stats (correct/missed/answered history).
  - `SettingsScreen`: set questions/day and notification times.

- Domain layer:
  - `QuizEngine`: chooses question, checks answers, persists results.
  - `NotificationService`: schedules multiple notifications every day.
  - `StorageService`: AsyncStorage wrapper with typed data.
  - `TriviaApi`: calls Open Trivia DB and local fallback dataset.

- Data model:
  - `Question`: id, category, question, choices[], answer
  - `StatsEntry`: timestamp, questionId, correct (boolean), mode
  - `UserSettings`: dailyTarget, schedule (["08:00","12:00","18:00"]), language

### 2.2) UX flow
1. App opens => load settings + schedule.
2. If in-app question pending, show question card; else auto-fetch.
3. User answers => show immediate feedback, record entry, update stats.
4. daily notifications at configured times; tap opens app and loads new question.
5. Stats page shows totals and trend graphs.

## 3) Development Plan
- Phase 1: scaffolding and core view
  - `npx create-expo-app .` with TypeScript.
  - Add navigation (React Navigation).
  - Build Home, Summary, Settings screens.
  - Implement static questions + local state.

- Phase 2: persistence & notifications
  - AsyncStorage persistence for stats/settings.
  - expo-notifications scheduling based on settings.

- Phase 3: API integration & polish
  - Open Trivia DB integration with offline fallback.
  - Better question selection (random, no repeat same day).
  - Loading indicator and error handling.

- Phase 4: testing + i18n
  - Unit tests for quiz engine and storage.
  - Add `react-i18next` with DE/EN resources.

## 4) Checklist
- [x] no backend required
- [x] cross-platform supported (Android/iOS/Web)
- [x] configurable questions/day
- [x] notification triggers new question
- [x] correct/missed/timestamps tracked

## 5) Run & Test
- `npm install`
- `npm run start`
- `npm run android` (Android Emulator)
- `npm run ios` (iOS Simulator)
- `npm run web` (optional web UI)

## 6) APIs + Fallback
- `src/services/quiz.ts`: Open Trivia DB public API usage
- URL: `https://opentdb.com/api.php?amount=1&type=multiple&encode=url3986`
- Fallback: `src/data/questions.ts` if the network fetch fails (inkl. regionale Fragen zu Oberösterreich/Österreich und globale Allgemeinfragen)

## 7) Important notes
- `expo-notifications` may be limited on web; mobile apps are primary target.
- Use local `AsyncStorage` for settings and stats (no backend required).
- The app can be extended with local categorizations, difficulty levels, and language modes.

