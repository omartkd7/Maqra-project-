# 📚 MAQRA — Master Prompt Pack

> Complete prompt kit to build **Maqra**, a Moroccan reading-tracker app in React Native + Expo, using the **Vibe Coding** workflow (Google Stitch for UI + manual logic guided by AI).
>
> Use the prompts below in order. Section A goes to **Google Stitch** (UI only). Section B goes to your **AI coding assistant** (Claude / Cursor / ChatGPT) for the logic. Section C is the **Jira/MCP** ticket plan.

---

## 0. PROJECT IDENTITY

- **Name**: Maqra (مقرأ — "place of reading")
- **Tagline (FR)**: *Votre bibliothèque de lecture marocaine*
- **Platform**: React Native + Expo SDK 54+ (TypeScript)
- **Storage**: 100% local — AsyncStorage, no external API
- **Languages**: Arabic (RTL), French, Tamazight (Amazigh)
- **Screens**: 3 (Library / Book Detail / Stats & Profile)
- **Navigation**: Expo Router with bottom tabs

---

## 1. DESIGN SYSTEM (give this to Stitch + use in code)

### 1.1 Brand mood
Moroccan craftsmanship meets modern minimalism. Inspired by **zellige** geometric tiles, sun-bleached medina walls, and traditional book covers. Calm, warm, premium — not touristy.

### 1.2 Color palette

| Token | Hex | Usage |
|---|---|---|
| `--majorelle` | `#2E5EAA` | Primary, headers, active tabs |
| `--majorelle-deep` | `#1B3D78` | Pressed state, dark accents |
| `--terracotta` | `#C75B3C` | Secondary, CTAs, progress |
| `--terracotta-soft` | `#E8A48C` | Highlights, badges |
| `--mint` | `#7FB89E` | Success, "terminé" status |
| `--saffron` | `#E8B547` | Stars, streak flame, warnings |
| `--sand` | `#F5EFE4` | Background (light) |
| `--clay` | `#E8DCC4` | Card surface |
| `--ink` | `#1F1A14` | Primary text |
| `--ink-soft` | `#6B6258` | Secondary text |
| `--zellige-line` | `#C9B894` | Borders, dividers |

### 1.3 Typography
- **Headings**: `Tajawal` or `IBM Plex Sans Arabic` (supports Arabic + Latin) — 700/600
- **Body**: `Inter` or system — 400/500
- **Sizes**: 32 / 24 / 20 / 17 / 15 / 13 / 11 (px)
- **Line-height**: 1.4 body, 1.2 headings

### 1.4 Spacing & radius
- Spacing scale: **4 / 8 / 12 / 16 / 20 / 24 / 32 / 48**
- Radius: **8** small, **16** cards, **24** sheets, **999** pills
- Card shadow: subtle — `0 2 8 rgba(31,26,20,0.08)`

### 1.5 Iconography
Lucide-react-native, stroke 1.75, rounded. Use `BookOpen`, `Library`, `User`, `Camera`, `Play`, `Pause`, `Square`, `Flame`, `Star`, `Plus`, `Search`, `Filter`.

### 1.6 Zellige motif
Small 8-point star pattern as background watermark on the Library header (opacity 6–8%). One reusable SVG component.

---

## 2. SCREENS SPEC (read before writing Stitch prompts)

### Screen 1 — Library (`app/(tabs)/index.tsx`)
- Header: greeting + zellige watermark
- Annual goal: animated **progress ring** (e.g. 7 / 24 books)
- Stat row: 3 mini-cards (total books, pages read, finished this month)
- Filter chips: All · A lire · En cours · Terminé · ع · FR · ⵣ
- Search bar
- Book list (`FlashList`): cover thumb, title, author, language tag, status pill
- Floating "+" button → Add Book modal

### Screen 2 — Book Detail (`app/book/[id].tsx`)
- Hero: cover image + gradient overlay + title/author
- Progress ring: current page / total pages
- Page input + "Mettre à jour" button
- Reading session block: large timer `00:00:00`, Play / Pause / Stop with haptic feedback
- Animated counters: pages read this session, time elapsed
- Star rating (1–5)
- Status selector pills

### Screen 3 — Stats & Profile (`app/(tabs)/profile.tsx`)
- Round profile photo (tap → camera/library picker)
- Name + member since
- Stat grid 2×2: total books · total pages · total time · streak 🔥
- Bar chart: books finished per month (last 6 months) — pure SVG, no chart lib
- Session history (`FlashList`, fade-in animation)
- Settings row: language toggle, delete account/data

---

## 3. SECTION A — GOOGLE STITCH PROMPTS

> Paste each prompt one at a time into https://stitch.withgoogle.com. Generate, refine, then export the React Native code into `components/ui/` and `app/`. **Strip any logic** — Stitch UI is presentation only.

### 3.1 Master system prompt for Stitch
```
You are designing screens for "Maqra", a Moroccan personal-reading-tracker mobile app
built in React Native + Expo. Visual identity: Moroccan zellige-inspired, calm and premium.

Colors (use exactly):
- Background sand: #F5EFE4
- Card clay: #E8DCC4
- Primary Majorelle blue: #2E5EAA
- Secondary terracotta: #C75B3C
- Success mint: #7FB89E
- Saffron accent: #E8B547
- Ink text: #1F1A14
- Soft ink: #6B6258
- Border zellige line: #C9B894

Typography: Tajawal for headings, Inter for body. Support Arabic RTL layouts.
Spacing scale: 4/8/12/16/20/24/32. Radius: 16 for cards, 24 for sheets, 999 pills.
Icons: Lucide, stroke 1.75. No emojis in UI.
Style: clean, generous whitespace, soft shadows, no glassmorphism, no neon.
Include a subtle 8-point-star zellige pattern as a header watermark at 7% opacity.

Output: React Native + TypeScript code, presentational only (no state, no hooks
other than UI). Use StyleSheet.create. Accept all data via props with placeholder defaults.
```

### 3.2 Screen 1 — Library prompt
```
[Master system prompt above]

Design screen: LibraryScreen.
- Top: header with "السلام عليكم، Mohamed" (greeting, mixed AR/FR), small notification bell
- Zellige watermark behind header
- Annual goal card: large animated progress ring on left, "7 / 24 livres" centered,
  subtitle "Objectif 2026" — Majorelle blue ring on clay background
- Row of 3 stat cards: "Total" / "Pages lues" / "Ce mois" with big numbers
- Search input with magnifier icon, placeholder "Rechercher un titre ou auteur..."
- Horizontal scroll of filter chips: Tous, À lire, En cours, Terminé, ع, FR, ⵣ
- Book list — each row: 60x90 cover, title (16 semibold), author (13 soft ink),
  language tag pill, status pill (color by status). Right chevron.
- Floating action button bottom-right, terracotta, plus icon, shadow.
All props with sensible defaults. No business logic. No useState beyond visual toggles.
```

### 3.3 Screen 2 — Book Detail prompt
```
[Master system prompt above]

Design screen: BookDetailScreen.
- Hero 280px height: book cover blurred as background + gradient overlay (Majorelle to transparent),
  centered sharp cover thumbnail (140x200, radius 12), title (24 bold) + author (15) below in white.
- Back arrow top-left, share icon top-right.
- Progress section: large progress ring (160px) showing "142 / 320 pages" with percentage center.
  Below: text input "Page actuelle" + terracotta button "Mettre à jour".
- Reading session card: huge timer "00:14:32" mono font, three round buttons Play/Pause/Stop.
  Two animated counter pills underneath: "12 pages cette session", "14 min".
- Star rating row (5 stars, saffron).
- Status segmented control: À lire | En cours | Terminé.
Props-driven, no logic. Use a placeholder PNG for cover.
```

### 3.4 Screen 3 — Profile & Stats prompt
```
[Master system prompt above]

Design screen: ProfileStatsScreen.
- Top: 96px round profile photo with camera badge overlay, name "Mohamed Harbouli",
  subtitle "Membre depuis juin 2026".
- 2x2 stat grid: Livres lus, Pages totales, Temps total (formatted "12h 34m"),
  Streak with flame icon "7 jours".
- Section title "Livres terminés par mois" + simple SVG bar chart, 6 bars,
  terracotta bars on clay background, month labels under (jan→juin).
- Section title "Historique de lecture" + list of sessions: book cover thumb,
  title, date "Hier", duration "32 min", pages "+15".
- Bottom: language selector (AR / FR / ⵣ), "Réinitialiser les données" button outlined red.
No logic. Props only.
```

### 3.5 Add-Book modal prompt
```
[Master system prompt above]

Design a bottom-sheet modal "Ajouter un livre":
- Drag handle, title "Nouveau livre"
- Tap area to add cover photo (camera icon, dashed border, 140x200)
- Inputs: Titre, Auteur, Nombre de pages, Langue (segmented AR/FR/ⵣ), Statut
- Sticky bottom button "Ajouter à ma bibliothèque" full-width terracotta.
Presentational only.
```

---

## 4. SECTION B — LOGIC PROMPTS (manual implementation, AI as guide only)

> ⚠️ You write every line yourself. Use these prompts to **ask the AI to explain**, never to dump code. Read, understand, then type it manually.

### 4.1 Project structure (build this first)
```
maqra/
├── app/
│   ├── _layout.tsx
│   ├── (tabs)/
│   │   ├── _layout.tsx
│   │   ├── index.tsx          # Library
│   │   └── profile.tsx        # Stats & Profile
│   └── book/[id].tsx          # Detail
├── components/
│   ├── ui/                    # Stitch output goes here (pure presentation)
│   │   ├── BookCard.tsx
│   │   ├── ProgressRing.tsx
│   │   ├── StatCard.tsx
│   │   ├── FilterChip.tsx
│   │   └── ZelligePattern.tsx
│   └── feature/               # composed UI wired to store
├── store/                     # YOUR logic — Zustand
│   ├── books.store.ts
│   ├── sessions.store.ts
│   └── profile.store.ts
├── lib/                       # YOUR logic — pure functions
│   ├── stats.ts               # progress, streak, monthly counts
│   ├── time.ts                # format ms→hh:mm:ss
│   ├── i18n.ts                # AR/FR/AMZ strings + RTL helpers
│   └── storage.ts             # AsyncStorage wrapper
├── hooks/
│   ├── useReadingTimer.ts
│   └── useCameraPermission.ts
├── constants/
│   └── theme.ts               # tokens from §1.2–1.4
└── types/
    └── index.ts               # Book, Session, Profile
```

### 4.2 Types to write yourself
```ts
// types/index.ts
export type Language = 'ar' | 'fr' | 'amz';
export type BookStatus = 'to_read' | 'reading' | 'done';

export interface Book {
  id: string;
  title: string;
  author: string;
  language: Language;
  totalPages: number;
  currentPage: number;
  status: BookStatus;
  rating: number;        // 0–5
  coverUri?: string;     // local file URI
  createdAt: number;
  finishedAt?: number;
}

export interface ReadingSession {
  id: string;
  bookId: string;
  startedAt: number;
  endedAt: number;
  durationMs: number;
  pagesRead: number;
}

export interface Profile {
  name: string;
  photoUri?: string;
  annualGoal: number;
  preferredLanguage: Language;
  createdAt: number;
}
```

### 4.3 Logic prompts to ask the AI (one at a time)

Use them like: *"Explain how to do X in React Native / Zustand — don't write the full file, give me the concept and 3-line snippets I'll rewrite myself."*

1. **Zustand store with AsyncStorage persistence** — "Explain `persist` middleware, what storage adapter signature it expects, and how partial state hydration works."
2. **Progress calculation** — "Given currentPage and totalPages, what's the cleanest pure function returning a clamped 0–1 ratio?"
3. **Streak algorithm** — "I have a list of sessions with timestamps. Explain the algorithm to compute the consecutive-day streak ending today, accounting for the device timezone."
4. **Reading timer hook** — "Explain how to build a `useReadingTimer` hook with start/pause/stop. How do I avoid setInterval drift and clean up on unmount?"
5. **Monthly stats** — "How to group finished books by month for the last 6 months in plain JS, returning a fixed-length array even when a month has zero?"
6. **Camera + permissions** — "Walk me through `expo-image-picker` + `expo-camera`: requesting permission, the response shape, where to save the URI, and how to handle denial."
7. **RTL handling** — "How does React Native handle RTL with `I18nManager`? What's the difference between layout RTL and per-text alignment? Why is restart needed?"
8. **Reanimated progress ring** — "Explain `useSharedValue` + `withTiming` for an SVG circle's `strokeDashoffset`. Why must it be animated via `useAnimatedProps`?"
9. **FlashList vs FlatList** — "When is FlashList worth it for ~50 items? Trade-offs vs FlatList for this project."
10. **Cleanup on unmount** — "What's the danger of a running timer when leaving the BookDetail screen? Show the useEffect cleanup pattern."

### 4.4 Required animations (Reanimated, 60fps)
1. Progress ring fill on mount + on value change
2. Page counter tick-up (`withTiming` on shared value)
3. Filter-chip selection (scale + color)
4. Book row entering animation in FlashList (`FadeInDown.delay(index*40)`)

---

## 5. SECTION C — JIRA / MCP TICKET PLAN

Paste this into your Jira MCP prompt to seed the board.

### Epic 1 — Setup & Design System
- T-1 Init Expo TS project + path aliases + Expo Router
- T-2 Implement `constants/theme.ts` from design tokens
- T-3 Install fonts (Tajawal, Inter) via `expo-font`
- T-4 Build `ZelligePattern.tsx` reusable SVG

### Epic 2 — UI from Stitch
- T-5 Generate Library screen in Stitch, integrate to `components/ui/`
- T-6 Generate Book Detail screen
- T-7 Generate Profile/Stats screen
- T-8 Generate Add-Book bottom sheet

### Epic 3 — State & Persistence (manual)
- T-9 Define types in `types/index.ts`
- T-10 Write `books.store.ts` with Zustand + persist
- T-11 Write `sessions.store.ts`
- T-12 Write `profile.store.ts`
- T-13 Write `lib/storage.ts` AsyncStorage adapter

### Epic 4 — Business logic (manual)
- T-14 `lib/stats.ts` — progress, totals, monthly
- T-15 Streak algorithm + unit test in head
- T-16 `useReadingTimer` hook with cleanup
- T-17 `lib/time.ts` formatters

### Epic 5 — Native capabilities
- T-18 Camera permission flow + profile photo
- T-19 Book cover via `expo-image-picker`
- T-20 Haptics on timer Play/Pause/Stop

### Epic 6 — i18n & RTL
- T-21 `lib/i18n.ts` strings AR/FR/AMZ
- T-22 RTL toggle + `I18nManager.forceRTL` UX
- T-23 Verify per-book text alignment by language

### Epic 7 — Animations
- T-24 Progress ring Reanimated
- T-25 Counter tick-up animation
- T-26 Filter chip transition
- T-27 List entering animations

### Epic 8 — Edge cases & polish
- T-28 Empty library state
- T-29 Permission denied UX
- T-30 Delete book / session confirmations
- T-31 README + STITCH.md + screenshots
- T-32 Demo video 1–3 min

Each ticket: **acceptance criteria** = 2–3 bullet checks the evaluator can verify on device.

---

## 6. README.md TEMPLATE (for your repo)

```md
# Maqra — Votre bibliothèque de lecture marocaine

React Native + Expo app to catalog and track personal reading, 100% local.

## Stack
- Expo SDK 54, TypeScript, Expo Router
- Zustand (persist via AsyncStorage)
- Reanimated 3, Lucide icons, expo-camera, expo-image-picker, expo-haptics

## Architecture
- `app/` — routes only (kebab-case)
- `components/ui/` — presentational (generated by Stitch, no logic)
- `components/feature/` — composed components wired to store
- `store/` — Zustand stores (written manually)
- `lib/` — pure functions (stats, time, i18n, storage)
- `hooks/` — custom hooks (timer, permissions)
- `constants/theme.ts` — design tokens
- `types/` — shared TS types

## Vibe Coding workflow
- **UI**: generated with Google Stitch → integrated into `components/ui/`. See `STITCH.md` for prompts.
- **Logic**: 100% written by hand. AI was used only to explain concepts (Zustand persist, streak algorithm, Reanimated shared values, RTL). No copy-paste of business logic.

## Run
```bash
npm install
npx expo start
```
Test on physical device (Expo Go).

## Screens
1. Library — list, filters, annual goal
2. Book Detail — progress, reading timer
3. Profile & Stats — photo, streak, monthly chart

## i18n
Arabic (RTL), French, Tamazight. Switch in Profile.
```

---

## 7. ORAL DEFENSE CHEAT SHEET

Be ready to explain **without notes**:

1. **Progress calc**: `clamp01(currentPage / totalPages)` — why clamp, why pure.
2. **Streak**: sort sessions desc, walk back day-by-day comparing local-date strings, stop on gap.
3. **Persistence**: Zustand `persist` middleware + AsyncStorage adapter — what gets serialized, hydration timing.
4. **RTL**: `I18nManager.forceRTL` + restart; layout flips automatically, text direction inherits.
5. **Timer cleanup**: `useEffect` return → `clearInterval`; otherwise leak on unmount.
6. **Why FlashList**: view recycling — constant memory regardless of list size.

---

## 8. FINAL CHECKLIST BEFORE SUBMISSION

- [ ] Repo on GitHub with regular commits (1 per ticket minimum)
- [ ] `npx expo start` works on physical device
- [ ] 3 screens navigable, no crashes
- [ ] Book progress, timer, stats all correct
- [ ] Data survives full app close
- [ ] Profile photo via camera works
- [ ] At least 4 Reanimated animations at 60fps
- [ ] RTL works for Arabic books
- [ ] Empty / permission-denied / loading states handled
- [ ] TypeScript, no blocking warnings
- [ ] Jira board reflects real work, columns moved
- [ ] README.md + STITCH.md present
- [ ] Screenshots (light mode + Arabic RTL)
- [ ] Demo video 1–3 min uploaded

---

**🟦 Majorelle · 🟧 Terracotta · 🟩 Mint — bismillah, ship it.**
