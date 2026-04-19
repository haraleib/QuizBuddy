# Features

## Core

- **Daily Quiz** — notification → open app → answer question → instant feedback ✅
- **Practice Mode** — unlimited questions, no daily limit, no stats recorded ✅
- **Multiple Choice** — 4 answers per question, correct/wrong highlighted ✅
- **Correct Answer Display** — wrong answers show the correct one in green ✅
- **Onboarding** — first launch picks country and language ✅

## Questions

- **English questions** — live from Open Trivia DB (public API, no auth) ✅
- **German questions** — curated local dataset (~50 questions) ✅
- **Offline fallback** — local questions used when API fails ✅
- **Regional weighting** — Austria, Germany, Switzerland, or global mix ✅
- **No same-day repeats** — question dedup within a session ✅

## Notifications & Reminders

- **Push notifications** — configurable times, mobile only (expo-notifications) ✅
- **Time picker** — native Material Design 3 TimePickerModal for setting times ✅
- **Email reminders** — web-only via EmailJS, toggle + email input in Settings ✅

## Statistics

- **Accuracy tracking** — correct / wrong / total count ✅
- **Answer history** — timestamped entries, capped at 500 ✅
- **Reset statistics** — with confirmation dialog, feature-flagged ✅
- **Share stats** — native Share API or WhatsApp deep link ✅

## Social

- **Invite friends** — share invite via native Share API or WhatsApp ✅
- **Share stats** — summary text with accuracy and question count ✅

## Settings

- **Daily question goal** — configurable 1–20 ✅
- **Language** — German / English ✅
- **Country** — AT, DE, CH, Other ✅
- **Region bias** — regional / balanced / global ✅
- **Notification times** — add/remove via time picker chips ✅
- **Email reminders toggle** — web only, with email input ✅

## Design

- **Material Design 3** — react-native-paper v5 with custom theme ✅
- **Responsive layout** — phone / tablet / desktop breakpoints ✅
- **Bottom tab navigation** — Quiz, Practice, Stats, Settings ✅
- **Roboto fonts** — loaded via expo-font ✅

## Monetization (prepared, not active)

- Google AdMob banner and interstitial slots ✅
- Disabled by default (`ADS_ENABLED = false`) ✅
- Requires Expo dev build for ads to work ✅

## Deployment

- **Netlify** — preconfigured `netlify.toml` with build, routing, security headers ✅
- **EAS Build** — Android (AAB) and iOS (IPA) via `eas build` ✅
- **Security headers** — CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy ✅

## Testing

- **Unit tests** — quiz engine, storage service, notification service (Jest) ✅
- **31 passing tests** across 3 test suites ✅

---

## Next Feature Ideas

Concrete ideas for future development, roughly ordered by impact:

### 1. Dark Mode
The MD3 theme already supports `MD3DarkTheme`. Add a toggle in Settings that switches between light and dark. Store preference in AsyncStorage. Low effort, high visual impact.

### 2. Streak Tracking
Track consecutive days with at least one answered question. Show a streak counter (🔥 5-day streak!) on the Home screen. Reset to 0 on a missed day. Motivates daily engagement.

### 3. Difficulty Levels
Open Trivia DB supports a `difficulty` parameter (easy / medium / hard). Add a difficulty selector in Settings or on the question card. Show difficulty badge on each question.

### 4. Category Selection
Let users pick quiz categories: Science, History, Geography, Sports, Entertainment, etc. Open Trivia DB has 24 categories. Show category chips in Settings or as a filter on the Home screen.

### 5. Achievement Badges
Milestone rewards: "First Question", "10-Day Streak", "100 Questions Answered", "Perfect Week" (7 days 100% accuracy). Display in a new Achievements tab or on the Stats screen.

### 6. Spaced Repetition
Re-ask questions the user got wrong after N days (e.g., 1, 3, 7 days later). Track which questions were missed and schedule them for review. Helps retention.

### 7. Progress Charts
Weekly/monthly trend graphs on the Stats screen using `react-native-chart-kit` or `victory-native`. Show accuracy over time, questions per day, streak history.

### 8. Offline Question Caching
When online, pre-fetch and cache 10–20 API questions in AsyncStorage. Serve from cache when offline. Ensures variety even without network.

### 9. Custom Question Packs
Let users import/export question JSON files. Share custom packs with friends. Could support community-created regional packs (e.g., "Oberösterreich Quiz").

### 10. Accessibility
Screen reader labels (`accessibilityLabel` on all interactive elements), high contrast mode, font scaling support, keyboard navigation for web. Follow WCAG 2.1 AA guidelines.

---

## Version History

- **v0.1.0** (2026-04-02): Core quiz, stats, settings, Material Design UI, testing framework
- **v0.2.0** (2026-04-19): Practice mode, sharing, email reminders, time picker, security hardening, deployment setup
