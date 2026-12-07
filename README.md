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

## Navigation flow

```text
Root Stack (src/app/_layout.tsx)
├── (tabs)  ── src/app/(tabs)/_layout.tsx  (native tab bar)
│   ├── Home     /          search preview + category grid
│   └── Explore  /explore   store info
└── category/[id]   /category/<id>   pushed when a category card is tapped
        ├── valid id with products   → 2-column FlatList of ProductCards
        ├── valid id, no products    → "This shelf is still empty" (ListEmptyComponent)
        └── unknown id (e.g. 999)    → "Category not found" + Back to Home
```

Home → tap a category → `router.push({ pathname: '/category/[id]', params: { id } })` → header back arrow returns to Home
(search text kept). Tabs are visible on Home/Explore; the category screen opens above them in the root Stack.

## Folder tree

```text
src/
  app/
    _layout.tsx            root Stack
    (tabs)/
      _layout.tsx          tab navigator (Home, Explore)
      index.tsx            Home
      explore.tsx          Explore
    category/
      [id].tsx             one dynamic screen for every category
  components/
    CategoryCard.tsx       reusable category card (category, onPress)
    ProductCard.tsx        reusable product card (product, onAdd)
    app-tabs.tsx           native tab bar (Expo starter, restyled)
    app-tabs.web.tsx       web tab bar (Expo starter, restyled)
  constants/
    theme.ts               colours, spacing, radius, font sizes
  data/
    categories.ts          Category type + 6 categories
    products.ts            Product type + 16 products
docs/
  screenshots/             screenshots for each assignment (Expo Web, phone size)
```

## TypeScript models

```ts
export type Category = {
  id: string;
  name: string;
  image: string;
};

export type Product = {
  id: string;
  categoryId: string; // must equal a Category id
  name: string;
  price: number;      // rupees; ₹ is added in the UI
  quantity: string;   // pack size, e.g. "Pack of 5"
  image: string;
};

// Component props
type CategoryCardProps = { category: Category; onPress: () => void };
type ProductCardProps = { product: Product; onAdd: (product: Product) => void };
```

## Test scenarios

| # | Scenario | Steps | Expected |
|---|---|---|---|
| 1 | Home renders | Open app | Header row (CampusStore + North Campus), tagline, location, search, "Shop by Category", 6 cards |
| 2 | Small phone | 320 px wide screen, scroll | Text readable, pill wraps, list scrolls |
| 3 | Search preview | Type "gel pens" | Clear button + "Searching for: gel pens"; grid unchanged (no filtering) |
| 4 | Spaces only | Type "   " | Clear shows, no preview (`trim()`) |
| 5 | Clear | Tap Clear | Input empty, Clear + preview hidden |
| 6 | Category routing | Tap each of the 6 cards | Header title + heading match the card |
| 7 | Product filtering | Open each shelf | Stationery 4, Snacks 4, Study Gear 4, Bottles & Mugs 2, Room Essentials 2 — no product on a wrong shelf |
| 8 | Two-column grid | Open Snacks | 2 cards per row, aligned, long names max 2 lines |
| 9 | Empty category | Open Lab Gear | Cover image, "Lab Gear" with a "0 items" pill + "This shelf is still empty" card with a "Browse other shelves" button |
| 10 | Invalid id | Open `/category/999` | Title "Category", red "Category not found", Back to Home button — different from #9 |
| 11 | ADD | Tap ADD on any product (Expo Go) | Alert "Cart coming soon" naming that product; nothing else changes |
| 12 | Back + tabs | Search "mug", open a shelf, press back, switch tabs | Returns to Home with "mug" kept; Explore/Home tabs work |
| 13 | Image fallback | Offline / broken URL | Card shows the item's first letter, same size |

Checks: `npx tsc --noEmit` and `npx expo lint` pass with no errors.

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

### Assignment 2 — Interactive Home + Data-Driven Categories

**What was added**
- Search is now a **controlled** `TextInput`: `const [searchQuery, setSearchQuery] = useState('')` with
  `value={searchQuery}` and `onChangeText={setSearchQuery}`.
- A **Clear** button appears only while the input is not empty (`searchQuery.length > 0 && ...`).
- When `searchQuery.trim()` is not empty, a highlighted **"Searching for: …"** preview shows. Data is **not** filtered yet.
- `src/data/categories.ts` exports the `Category` type `{ id, name, image }` and a typed `Category[]` of six campus shelves:
  Stationery, Snacks, Study Gear, Bottles & Mugs, Room Essentials, Lab Gear.
- `src/components/CategoryCard.tsx` — reusable card taking `category: Category` and an `onPress` callback; shows the image and
  name inside an accessible `Pressable` (`accessibilityRole="button"`). If an image fails to load, the card shows the first
  letter of the category instead (optional polish).
- Home renders the grid with `categories.map(...)`, `key={category.id}` and a two-column `flexWrap` layout.
- Tapping a card shows an `Alert` with that category's name (navigation comes in Assignment 3).

**Concepts used:** useState, controlled TextInput, conditional rendering, Pressable, Image, type aliases, typed arrays,
props and callbacks, map.

**Files:** `src/app/index.tsx`, `src/data/categories.ts` (new), `src/components/CategoryCard.tsx` (new).

**Screenshots**

| Category grid | Search preview + Clear |
|---|---|
| ![Grid](docs/screenshots/a2-home-grid.png) | ![Search](docs/screenshots/a2-home-search.png) |

> Note: `Alert.alert` shows a native dialog on Android/iOS (Expo Go). React Native Web does not draw alerts, so record the
> alert part of the demo on a phone or emulator.

### Assignment 3 — Category Navigation

**What was added**
- Root `src/app/_layout.tsx` is now a **Stack**. The Home and Explore screens moved into `src/app/(tabs)/`, and
  `src/app/(tabs)/_layout.tsx` reuses the existing native tab navigator (`AppTabs`).
- One dynamic screen `src/app/category/[id].tsx` serves every category — no separate file per category.
- Home uses `useRouter()` and, inside the card's press callback, calls
  `router.push({ pathname: '/category/[id]', params: { id: category.id } })` (replaces the A2 alert).
- The category screen reads the id with typed `useLocalSearchParams<{ id: string }>()` and looks it up with
  `categories.find((item) => item.id === id)`.
- Header title is set with `<Stack.Screen options={{ title: category?.name ?? 'Category' }} />`.
- Valid id → category name + "Products for this shelf are coming next." Unknown id (e.g. `/category/999`) →
  "Category not found" with a **Back to Home** button, no crash. The header back arrow returns to Home with the search text kept.

**Concepts used:** root Stack + tabs layout, Expo Router, useRouter/push, `[id]` dynamic route, useLocalSearchParams, find,
optional chaining (`?.`) and nullish fallback (`??`), conditional rendering.

**Files:** `src/app/_layout.tsx`, `src/app/(tabs)/_layout.tsx` (new), `src/app/(tabs)/index.tsx` (moved),
`src/app/(tabs)/explore.tsx` (moved), `src/app/category/[id].tsx` (new).

**Navigation flow**

```text
Root Stack
├── (tabs)            Home | Explore   (tab bar visible)
└── category/[id]     pushed on top when a category card is tapped (back arrow returns to Home)
```

**Screenshots**

| Category screen (Snacks) | Unknown id `/category/999` |
|---|---|
| ![Category](docs/screenshots/a3-category.png) | ![Not found](docs/screenshots/a3-not-found.png) |

### Assignment 4 — Product Data and Reusable Cards

**What was added**
- `src/data/products.ts` exports the `Product` type `{ id, categoryId, name, price, quantity, image }` and a typed
  `Product[]` of **16 campus products**: Stationery 4, Snacks 4, Study Gear 4, Bottles & Mugs 2, Room Essentials 2.
  Every `categoryId` is a real `Category.id`. Lab Gear has no products yet (used for the empty state in A5).
- `price` is a plain number in the data (e.g. `60`); the `₹` sign is added only in the UI.
- `src/components/ProductCard.tsx` — reusable card with props `product: Product` and `onAdd: (product: Product) => void`.
  Shows the image (letter fallback if it fails), the name (max 2 lines), the pack size, the `₹` price and an **ADD** button.
- The category screen uses `products.filter((product) => product.categoryId === id)` and renders the matching
  `ProductCard`s with `ScrollView` + `map` and `key={product.id}`, two per row, plus an item count.
- ADD calls `onAdd(product)`; the screen shows an Alert: "Cart coming soon — *Product name* can't be added yet".
  There is **no cart state, counter or storage**.
- Unknown category ids still show "Category not found".

**Concepts used:** Product type, typed array, relationship via `categoryId`, find/filter, Image, Pressable,
typed `onAdd` callback, component props.

**Files:** `src/data/products.ts` (new), `src/components/ProductCard.tsx` (new), `src/app/category/[id].tsx`.

**Screenshots**

| Stationery shelf | Study Gear shelf (long name wraps to 2 lines) |
|---|---|
| ![Stationery](docs/screenshots/a4-stationery.png) | ![Study Gear](docs/screenshots/a4-study-gear.png) |

### Assignment 5 — Complete CampusStore Browsing Experience

**What was added**
- The category product list now uses **`FlatList`** instead of `ScrollView` + `map`:
  `data={categoryProducts}`, `renderItem={({ item }) => ...}`, `keyExtractor={(item) => item.id}`, `numColumns={2}`.
- `columnWrapperStyle` spaces the two cards in each row evenly; each cell is 48% wide so every card has the same width.
- `ListHeaderComponent` shows the category cover image, title and an item-count pill.
- `ListEmptyComponent` shows **"This shelf is still empty"** for a valid category with no products (Lab Gear is a real empty shelf).
- An unknown id still shows the separate, red **"Category not found"** view with a Back to Home button — no FlatList.
- ADD still only shows the product-specific alert. No cart.
- README now has the navigation flow, folder tree, TypeScript models and test scenarios (above).
- Final polish after review: Lab Gear has its own lab-glassware image; ADD and Clear have bigger touch areas (`hitSlop`);
  "Back to Home" on the not-found view goes back when there is history (otherwise replaces with Home); tab screens
  take only the top/side safe-area edges because the tab bar handles the bottom; theme tokens are plain objects.

**Concepts used:** FlatList, data, renderItem, keyExtractor, numColumns, columnWrapperStyle, ListHeaderComponent,
ListEmptyComponent, conditional rendering, safe-area edges, flex layouts.

**Files:** `src/app/category/[id].tsx`, `README.md`, plus small polish in `CategoryCard`/`ProductCard`,
`src/app/(tabs)/index.tsx`, `src/app/(tabs)/explore.tsx`, `src/data/categories.ts`, `src/constants/theme.ts`.

**Screenshots**

| FlatList, 2 columns (Snacks) | Valid but empty (Lab Gear) | Invalid id (`/category/999`) |
|---|---|---|
| ![FlatList](docs/screenshots/a5-flatlist.png) | ![Empty](docs/screenshots/a5-empty.png) | ![Not found](docs/screenshots/a5-not-found.png) |
