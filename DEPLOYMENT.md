# Deployment Guide

## Running Tests

```bash
npm test                # Run all tests once
npm run test:watch      # Re-run on file changes
npm run test:coverage   # Generate coverage report
```

## Building for Web

```bash
npm run build:web
```

This runs `npx expo export --platform web` and outputs a static site to the `dist/` directory.

## Deploying to Netlify

### Option A: Git-Connected (Recommended)

1. Push your repo to GitHub / GitLab / Bitbucket
2. Go to [app.netlify.com](https://app.netlify.com) → **Add new site** → **Import an existing project**
3. Connect your repository
4. Netlify auto-detects `netlify.toml` — build command and publish directory are preconfigured
5. Click **Deploy site**

Every push to your main branch triggers an automatic redeploy.

### Option B: CLI Deploy

```bash
# Install Netlify CLI (one-time)
npm install -g netlify-cli

# Log in (one-time)
netlify login

# Link to your Netlify site (one-time)
netlify link

# Build and deploy
npm run deploy:netlify
```

The `predeploy:netlify` script runs `build:web` automatically before deploying.

### What's Configured

The `netlify.toml` file at the project root includes:

- **Build command**: `npx expo export --platform web`
- **Publish directory**: `dist`
- **SPA routing**: All paths redirect to `index.html` (for React Navigation)
- **Security headers**: CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy

## Environment Variables

No environment variables are required for a basic deployment. If you enable EmailJS email reminders, configure the keys in `src/config/features.ts` before building.
