# CampusStore

A mobile campus-essentials browsing app built with Expo, React Native and TypeScript.
Students can look through stationery, snacks, study gear, bottles and room essentials
sold at the campus store. It is a browsing interface only — there is no checkout.

Theme: **Notebook & ink** — warm paper background, deep navy ink text, highlighter-yellow accents
and a red "notebook margin" line on section titles.

## Run it

```bash
npm install
npx expo start      # scan the QR code with Expo Go, or press a (Android) / i (iOS) / w (web)
```

Checks used before every milestone:

```bash
npx tsc --noEmit    # typecheck
npx expo lint       # lint
```

## Change summary

### Assignment 1 — Foundation: CampusStore Home

**What was added**
- Replaced the Expo starter screens with a CampusStore **Home** screen and a simple **Explore** info screen (Home / Explore tabs kept).
- Header with app name, a "North Campus" location pill in a horizontal row (`flexDirection: 'row'`), the tagline
  "Ready for your next class?" and the store location.
- Search box (`TextInput`) with an informative placeholder. It is **uncontrolled** for now.
- `ScrollView` with the "Shop by Category" section title, short intro text and three text-only preview notes.
- All styles use `StyleSheet.create` and shared design tokens in `src/constants/theme.ts`.
- `SafeAreaView` keeps content away from the notch and status bar. Every string is inside a `Text`.
- Notebook & ink look: a navy "cover" header with a highlighter-yellow accent, a visible search label, a store-info strip (hours, days, pickup) and cards with a solid offset "block" shadow.
- Removed unused starter components, hooks and images.

**Concepts used:** Expo, View, Text, SafeAreaView, StyleSheet, Flexbox, ScrollView, TextInput.

**Files:** `src/app/index.tsx`, `src/app/explore.tsx`, `src/app/_layout.tsx`, `src/components/app-tabs.tsx`,
`src/components/app-tabs.web.tsx`, `src/constants/theme.ts`, `app.json`.

**Screenshots**

| Home | Small phone (320 px), scrolled |
|---|---|
| ![Home](docs/screenshots/a1-home.png) | ![Small phone](docs/screenshots/a1-home-small-scrolled.png) |
