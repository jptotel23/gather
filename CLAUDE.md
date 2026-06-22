# Gather — Social Marketplace

## Quick Start
```bash
cd C:\Users\noobf\AppData\Local\Temp\opencode\gather-mobile-app
npm install
npx expo start
```
Scan the QR code with Expo Go on your phone.

## Supabase Setup
1. Create a free project at https://supabase.com
2. Copy `supabase/schema.sql` into Supabase SQL Editor → Run
3. Optionally run `supabase/seed.sql` for demo data
4. Copy `.env.example` to `.env` and fill in your project URL + anon key

## Production Build
```bash
npx eas build --platform ios --profile production
npx eas build --platform android --profile production
```
Requires EAS CLI (`npm install -g eas-cli`) and an Expo account.

## Architecture
- Expo SDK 56 + expo-router (file-based routing in `app/`)
- Zustand stores: `authStore` (session), `uiStore` (toasts/modals)
- `@tanstack/react-query` for server state (configured offline-first)
- `@shopify/flash-list` for all list rendering
- Ionicons from `@expo/vector-icons` for all icons
- Mock data in `src/utils/mockData.ts` — auto-fallback when Supabase isn't configured

## Key Files
- `app/_layout.tsx` — root layout (providers, error boundary, navigation stack)
- `src/components/` — design system (Button, Card, ItemCard, Avatar, etc.)
- `src/utils/supabase.ts` — Supabase client (null when .env not configured)
- `supabase/schema.sql` — database schema, copy-paste to Supabase
