# Fix or Switch project context

## 1. Project overview

Fix or Switch is a Dutch-language, mobile-first interactive prototype for a CMD graduation project on sufficiency, developed in collaboration with CirCollab. It helps users explore repair, borrowing, and buying second-hand as alternatives to buying new products. The goal is a realistic, testable high-fidelity prototype. The student is the primary developer and favors simple, understandable solutions.

## 2. Current tech stack

- Nuxt 4.7.0, Vue 3.5.46, and Vue Router 5.5.3 (npm lockfile versions). UI logic uses Vue single-file components and JavaScript with `<script setup>`.
- `@nuxt/icon` 2.6.3 in SVG mode with the local Tabler icon set. Nuxt DevTools are disabled.
- Plain CSS and local TTF fonts. `nuxt.config.ts` holds framework configuration, and `tsconfig.json` references Nuxt-generated TypeScript configs.
- npm scripts provide `dev`, `build`, `generate`, and `preview`. The README is the Nuxt starter guide.

## 3. File and folder structure

| Location | Role |
| --- | --- |
| `app/app.vue` | Renders `NuxtPage` inside `NuxtLayout` and imports the global CSS. |
| `app/layouts/default.vue` | Wraps page content in the shared app shell with header and footer. |
| `app/pages/` | Home, situation and suggestion pages, plus repair route placeholders. |
| `app/components/` | Shared `AppHeader.vue` and `AppFooter.vue`. |
| `app/assets/css/`, `app/assets/fonts/` | CSS reset, global styles and tokens, font definitions, and font files. |
| `public/` | Static images, favicon, and `robots.txt`. |
| Root configs | `package.json`, `package-lock.json`, `nuxt.config.ts`, and `tsconfig.json`. |

## 4. Pages and routes

| Path | Current implementation |
| --- | --- |
| `/` | Home screen with hero, search-mode interaction, and mock activity. |
| `/situatie` | Heading-only page displaying “Situatie”. |
| `/suggesties` | Heading-only page displaying “Suggesties”. |
| `/repareren` | Heading-only page displaying “Repareren”. |
| `/repareren/:slug` | Placeholder displaying “Reparatie” and the route slug. |
| `/repareren/:slug/reviews` | Placeholder displaying “Reviews” and the route slug. |
| `/sessies/:id` | Linked from mock search history. There is no matching page file. |

## 5. Implemented features

- Home shows an illustrated hero, previous-session cards, and a progress grid. The cards and counters display static examples.
- Activating the “Start een nieuwe sessie” button opens search mode and focuses the item input with `preventScroll`. Search mode changes the placeholder, shows mock history and “Annuleren”, and hides the hero artwork, activity sections, and footer. Cancel exits search mode and blurs the input.
- The search trigger accepts keyboard activation and pointer taps under 500 ms with no more than 8px of movement. Pointer cancellation clears tap eligibility.
- Search mode uses the browser View Transitions API when available, with an immediate state update as fallback. The page disables the view-transition animation for reduced motion.

## 6. Features in progress

- The item input in search mode accepts text, but has no query binding, filtering, submit handler, or navigation into a session flow.
- Situation and suggestion screens contain only headings. The repair routes render headings, with the detail and reviews routes also displaying the slug. They have no provider lookup, repair details, or review data. Borrowing and second-hand are part of the project brief and have no implemented flows.
- Session history, progress counts, and footer navigation are visual placeholders. Footer links point to `#`, as does “Alle sessies”. Previous-session cards have empty link targets.

## 7. Reusable components

- `AppHeader.vue` renders an empty header.
- `AppFooter.vue` renders a sticky, translucent bottom bar with Home, Sessies, and Profiel items. Its global CSS hides it and takes it out of flow when a preceding sibling matches `main.searching`.
- The Nuxt `Icon` component supplies Tabler icons. The search field, history rows, session cards, and progress tiles are inline in the home page.

## 8. State management and data flow

- Home owns a local `searching` ref and tracks the requested state to avoid duplicate transitions. The trigger makes the input editable and focuses it immediately. `setSearching()` waits for Vue's DOM update with `nextTick()` in the view-transition path. The ref drives conditional markup, `main.searching`, and `body.is-searching` via `useHead()`.
- On entry, home calls `window.scrollTo(0, 0)`. It updates the root `--search-viewport-height` from `visualViewport.height` or `innerHeight` and refreshes it on Visual Viewport resize while searching. Cancel clears the property. Unmount clears it and removes the listener.
- The input value stays in the DOM. Cancel blurs the input and leaves the text in place while the page remains mounted.
- A local history array supplies IDs and labels to `NuxtLink`. Session and progress examples are literal template markup. There is no shared store, cross-page session state, persistence, or application backend.

## 9. Styling conventions and design tokens

- `reset.css` handles baseline styling and includes a `.visually-hidden` utility. `general.css` contains global typography, scrollbars, and `:root` tokens. `fonts.css` loads Cal Sans Bold for headings and Cal Sans Text UI for interface copy.
- Above 600px the shell is a centered, scrollable 393 × 852px flex column with rounded corners and `corner-shape: squircle`. At 600px or less it uses `100vw` by `100dvh` with square corners and automatic overflow. Scrollbars are hidden globally. On mobile, search mode sets the body height from `--search-viewport-height`.
- The palette uses warm neutrals for canvas, surfaces, and text (`--neutral-200` `#F4EDDD`, `--neutral-100` `#FFFDF6`, `--neutral-900` `#31271C`), with blue `#0084DD`, light blue `#CDEBFF`, and green, yellow, and pastel tokens.
- Shared padding uses `--inline-padding` (1rem) and `--block-padding` (2rem). Type sizes use `--h1-size`, `--h2-size`, `--h3-size`, `--p-size`, and `--small-text`. Home styles are mostly scoped, with global view-transition rules.

## 10. Mock data and external integrations

- Search history is a four-item array in `app/pages/index.vue` with Waterkoker, Telefoon, Oortjes, and Wasmachine.
- Both previous-session cards repeat the same kettle repair example, provider, and relative time. All four progress tiles show “3 items” and “Gerepareerd”.
- Home loads `blue-noise.png` and `floating-items-fs.png` locally. There are no application API calls, live provider results, or third-party service integrations in the source.

## 11. Known issues and limitations

- The implemented interaction ends at search mode. History links lead to an undefined session route, and the other placeholder links do not open their named screens.
- Search mode resets the window scroll position, while the app shell scrolls independently. The mobile search viewport value sizes the body, while the shell retains its `100dvh` height. Keyboard and scroll behavior remain unverified on devices.
- Global `.small-text` uses undefined `--small-text-size`. The defined token is `--small-text`, which the session timestamps already use.
- The home search input has a visually hidden label. The reset removes native input outlines, and the page styles supply no dedicated focus outline.
- This snapshot is based on source inspection. Build and browser behavior were not verified, and there is no test suite or test script in the project.

## 12. Last updated

2026-12-07
