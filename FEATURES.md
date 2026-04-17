# QuizBuddy - Features

## What It Is
A daily general-knowledge quiz app. You get push notifications, open the app, answer one question, see if you're right, check your stats, done. The goal is to improve your Allgemeinwissen bit by bit every day.

## Core Features

### Daily Quiz Flow
- Notification arrives → tap → app opens → one question appears
- Multiple-choice (4 answers), tap your answer
- Instant feedback: correct answer highlighted green, wrong answer red
- Stats update automatically, close the app until next notification

### First Launch Onboarding
- Pick your country (defaults regional question mix)
- Pick your language (DE / EN)
- That's it — straight to quiz

### Notifications
- Default: 3 per day (09:00, 13:00, 18:00)
- Fully configurable: change count and times in Settings
- Each notification opens directly to a fresh question

### Questions
- **English**: Open Trivia DB public API (live, no auth needed)
- **German**: Curated local dataset (~50 questions), mix of global + regional
- Offline fallback if API fails
- No repeat questions on the same day

### Regional Bias
- Questions weighted by your country setting (AT, DE, CH, etc.)
- Adjustable in Settings: Regional / Balanced / Global

### Statistics
- Correct / Wrong / Total count
- Accuracy percentage
- Answer history with timestamps
- All stored locally on device

### Settings
- Daily question target
- Notification times
- Country & language
- Regional bias preference

## Design
- Clean blue/white Material Design (react-native-paper)
- Professional, simple, no clutter
- Bottom tab navigation: Quiz | Stats | Settings

## Monetization (prepared, not active)
- Google AdMob integration ready
- Banner ad slot on Stats screen
- Interstitial hook between sessions (off by default)
- Requires Expo dev build for ads to show

## Tech Stack
- React Native (Expo) — cross-platform iOS + Android
- TypeScript
- AsyncStorage — all data on device, no backend
- Open Trivia DB — public API for English questions
- expo-notifications — push reminders
- react-native-paper — Material Design components
- react-native-google-mobile-ads — ad framework (prepared)

## Future Ideas
- Streaks & badges (daily streak counter, achievements)
- Difficulty levels (easy / medium / hard)
- Category filtering (history, science, geography)
- Progress charts (weekly trends, accuracy over time)
- Cloud sync for stats (optional backend later)
- More languages beyond DE/EN
- **High Contrast Mode**: Dark theme with better contrast
- **Larger Font Sizes**: Customizable text scaling
- **Multi-Language Support**: Complete i18n for UI and questions
  - German (DE) - fully resourced
  - English (EN) - fully resourced
  - Extensible for other languages
- **Keyboard Navigation**: Full keyboard support for accessibility

### Phase 6: Testing & Quality
- **Unit Tests**: Service logic (QuizEngine, StorageService, NotificationService) ✅
- **Component Tests**: UI components (HomeScreen, SummaryScreen, etc.)
- **Integration Tests**: End-to-end quiz flow
- **E2E Tests**: Full user workflows with detox
- **Performance Testing**: App responsiveness and memory usage
- **Accessibility Testing**: WCAG compliance

### Phase 7: Cloud & Social Features (Optional Backend)
- **Cloud Sync**: Sync stats across devices via Firebase or similar
- **User Accounts**: Optional login for cloud features
- **Social Sharing**: Share streaks and achievements
- **Multiplayer**: Challenges against friends
- **Backend Analytics**: Aggregate question difficulty, user trends

---

## Technical Roadmap

### Completed ✅
- React Native + Expo setup
- TypeScript configuration
- Material Design UI (react-native-paper)
- Bottom tab navigation
- AsyncStorage persistence
- Open Trivia DB integration + fallback
- Expo Notifications scheduling
- Regional question pool
- Jest testing framework
- Service layer architecture

### In Progress  
- Unit tests for core services
- Component tests for UI screens
- Feature documentation

### Planned
- i18n setup with react-i18next
- Chart library integration (react-native-chart-kit)
- Analytics module
- Content management system
- Cloud sync infrastructure

---

## API & Data Sources

### Open Trivia DB
- **URL**: `https://opentdb.com/api.php?amount=1&type=multiple&encode=url3986`
- **Response**: Single random multiple-choice question
- **Fallback**: Used when API unavailable or network error

### Local Question Pool
- **Location**: `src/data/questions.ts`
- **Content**: 6+ curated questions covering:
  - General knowledge (Allgemeinwissen)
  - Upper Austria (Oberösterreich)
  - Austria (Österreich)
  - Global topics (Weltweit)
- **Purpose**: Offline support and guaranteed content

---

## Architecture Overview

```
App.tsx (root provider, theme, notification setup)
├── src/navigation/AppNavigator.tsx (bottom tabs)
├── src/screens/
│   ├── HomeScreen.tsx (quiz flow, daily goal tracking)
│   ├── SummaryScreen.tsx (stats & history)
│   └── SettingsScreen.tsx (config, notifications)
├── src/services/
│   ├── quiz.ts (QuizEngine, API fetching)
│   ├── storage.ts (StorageService, AsyncStorage)
│   ├── notifications.ts (NotificationService, scheduling)
│   └── __tests__/ (unit tests)
├── src/data/
│   └── questions.ts (static question pool)
├── src/types.ts (TypeScript interfaces)
└── jest.config.js (test configuration)
```

---

## Getting Started

### Installation
```bash
npm install
npm run android    # Android Emulator
npm run ios        # iOS Simulator
npm run web        # Browser (optional)
```

### Running Tests
```bash
npm test              # Run all tests
npm run test:watch   # Watch mode
npm run test:coverage # With coverage report
```

### Development
```bash
npm run start  # Expo DevTools
```

---

## Contribute

To add features:
1. Check this roadmap to avoid duplication
2. Create a feature branch
3. Write tests before code (TDD)
4. Ensure Material Design compliance
5. Test on all platforms (Android/iOS/Web)
6. Update this roadmap with progress

---

## Version History

- **v0.1.0** (2026-04-02): Initial release with core quiz, stats, settings, Material Design UI, and testing framework
