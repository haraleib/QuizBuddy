# QuizBuddy — Release & Publishing Guide

## Prerequisites

1. **Node.js** 18+ installed
2. **EAS CLI** installed globally:
   ```bash
   npm install -g eas-cli
   ```
3. **Expo account**: Sign up at [expo.dev](https://expo.dev) and log in:
   ```bash
   eas login
   ```
4. **Apple Developer Account** ($99/year) — required for iOS App Store publishing
5. **Google Play Developer Account** ($25 one-time) — required for Android publishing

---

## 1. Configure EAS Build

Run the following to initialize EAS in your project:

```bash
eas build:configure
```

This creates an `eas.json` file. A recommended configuration:

```json
{
  "cli": { "version": ">= 12.0.0" },
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal"
    },
    "preview": {
      "distribution": "internal"
    },
    "production": {}
  },
  "submit": {
    "production": {}
  }
}
```

---

## 2. Versioning

Before each release, bump the version in `app.json`:

```json
{
  "expo": {
    "version": "1.0.1"
  }
}
```

For native builds, also set `ios.buildNumber` and `android.versionCode`:

```json
{
  "expo": {
    "ios": { "buildNumber": "2" },
    "android": { "versionCode": 2 }
  }
}
```

---

## 3. Android Publishing

### Build the AAB

```bash
eas build --platform android --profile production
```

This produces a signed Android App Bundle (AAB) in the cloud.

### Upload to Google Play Console

1. Go to [Google Play Console](https://play.google.com/console)
2. Create a new app (or select existing)
3. Navigate to **Release > Production**
4. Upload the AAB file downloaded from EAS
5. Complete the store listing:
   - App name, description, screenshots
   - Content rating questionnaire
   - Privacy policy URL
6. Submit for review

### Automated Submit (optional)

```bash
eas submit --platform android --profile production
```

This requires a Google Service Account JSON key configured in `eas.json`:

```json
{
  "submit": {
    "production": {
      "android": {
        "serviceAccountKeyPath": "./google-service-account.json"
      }
    }
  }
}
```

---

## 4. iOS Publishing

### Build the IPA

```bash
eas build --platform ios --profile production
```

EAS handles provisioning profiles and signing certificates automatically. You may be prompted to authenticate with your Apple Developer account.

### Upload to App Store Connect

```bash
eas submit --platform ios --profile production
```

Or manually:

1. Download the `.ipa` from EAS dashboard
2. Upload via [Transporter](https://apps.apple.com/app/transporter/id1450874784) (macOS app) or `xcrun altool`
3. Go to [App Store Connect](https://appstoreconnect.apple.com)
4. Select your app > **TestFlight** to test, or **App Store** to submit
5. Complete the store listing:
   - App name, subtitle, description
   - Screenshots for required device sizes (6.7", 6.5", 5.5" iPhones + iPad)
   - Privacy policy URL, age rating
6. Submit for App Review

### TestFlight (Beta Testing)

After the build is processed in App Store Connect:

1. Go to **TestFlight** tab
2. Add internal testers (up to 100) or external testers (up to 10,000)
3. Testers receive an invite to install via the TestFlight app

---

## 5. Web Publishing

### Export for Web

```bash
npx expo export --platform web
```

This produces a static site in the `dist/` directory.

### Deploy to Vercel

```bash
npm install -g vercel
cd dist
vercel --prod
```

### Deploy to Netlify

The project includes a `netlify.toml` with preconfigured build settings, SPA routing, and security headers.

**Git-connected (recommended):**
1. Push repo to GitHub
2. Go to [app.netlify.com](https://app.netlify.com) → Add new site → Import existing project
3. Connect your repository — Netlify auto-detects `netlify.toml`
4. Click Deploy

**CLI deploy:**
```bash
npm run deploy:netlify
```

This runs `build:web` automatically, then deploys `dist/` to Netlify. Requires `netlify-cli` installed globally (`npm install -g netlify-cli`).

See [DEPLOYMENT.md](DEPLOYMENT.md) for the full web deployment guide.

### Deploy to GitHub Pages

1. Install gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```
2. Add to `package.json` scripts:
   ```json
   "deploy:web": "npx expo export --platform web && gh-pages -d dist"
   ```
3. Run:
   ```bash
   npm run deploy:web
   ```

---

## 6. Environment & Secrets

### Ad Unit IDs

Update `src/config/ads.ts` with production ad unit IDs before release:

```ts
export const AD_UNIT_IDS = {
  banner: 'ca-app-pub-XXXX/YYYY',
  interstitial: 'ca-app-pub-XXXX/ZZZZ',
};
```

### App Signing

- **Android**: EAS manages signing keys by default. To use your own keystore, configure in `eas.json` under `build.production.android.credentialsSource: "local"`
- **iOS**: EAS manages certificates and provisioning profiles via your Apple Developer account

### Feature Flags

Review `src/config/features.ts` before production builds:

```ts
export const RESET_STATS_ENABLED = false; // disable for production if desired
export const EMAIL_NOTIFICATIONS_ENABLED = true; // requires EmailJS account
```

Review `src/config/ads.ts`:

```ts
export const ADS_ENABLED = true; // enable for production
```

---

## 7. Quick Reference

| Task | Command |
|---|---|
| Start dev server | `npm start` |
| Run on Android | `npm run android` |
| Run on iOS | `npm run ios` |
| Run on web | `npm run web` |
| Run tests | `npm test` |
| Build web static site | `npm run build:web` |
| Deploy to Netlify | `npm run deploy:netlify` |
| Build Android (prod) | `eas build --platform android --profile production` |
| Build iOS (prod) | `eas build --platform ios --profile production` |
| Export web | `npx expo export --platform web` |
| Submit Android | `eas submit --platform android` |
| Submit iOS | `eas submit --platform ios` |
| Check versions | `npx expo-doctor` |
