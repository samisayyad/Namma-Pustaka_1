# Namma-Pustaka

AI-Powered Smart Rural Library Assistant — a beautiful Expo mobile app that digitizes school libraries with AI features, gamification, and premium futuristic UI.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Mobile: Expo (React Native) + expo-router
- Fonts: Poppins (400/500/600/700)
- Icons: @expo/vector-icons (Feather)
- UI: LinearGradient, BlurView (glassmorphism)
- State: React Context + AsyncStorage
- Camera: expo-camera (QR scanning)
- API: Express 5 (backend)
- DB: PostgreSQL + Drizzle ORM

## Where things live

- `artifacts/mobile/` — Expo mobile app
- `artifacts/mobile/app/` — Expo Router screens
- `artifacts/mobile/components/` — Shared components
- `artifacts/mobile/contexts/AppContext.tsx` — App state (auth, books, user)
- `artifacts/mobile/constants/colors.ts` — Theme tokens (dark/light)
- `lib/api-spec/openapi.yaml` — API contract source of truth

## Architecture decisions

- Frontend-first: All data stored in AsyncStorage + in-memory mock data (no DB required for first build)
- Role-based UI: Student and Teacher roles have different screens/features
- Dark-first design: Deep navy (#0D0B26) base with indigo primary (#6366F1) and amber accent (#F59E0B)
- Glassmorphism via BlurView on iOS, semi-transparent backgrounds on Android
- QR scanning uses expo-camera with proper permission flow

## Product

- Animated onboarding (3 slides with custom illustrations)
- Login/Register with Student or Teacher role selection
- Home Dashboard with stats, featured book, category chips, quick actions
- Book Catalog grid with search and category filtering
- Book Details with flip animation, AI summary, borrow/return
- QR Scanner for book issue/return (native camera + simulated web fallback)
- AI Librarian chat (Vidya) with smart responses in English/Kannada
- Student Profile with achievements/badges and borrowed books
- Reading Leaderboard with podium display and monthly/weekly filter
- Teacher Dashboard with inventory, transactions, overdue tracking
- Analytics Dashboard with bar charts and category distribution

## User preferences

_Populate as you build._

## Gotchas

- expo-camera must be at ~17.0.10 (not 55.x) for Expo SDK 54 compatibility
- Poppins font replaces Inter for the app personality
- Glassmorphism card uses BlurView on iOS, fallback View on Android/web
- QR scanner shows simulated picker on web (camera not available)

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
