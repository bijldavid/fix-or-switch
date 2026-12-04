# Fix or Switch project context

## 1. Project overview

Fix or Switch is a Dutch-language, mobile-first interactive prototype for a CMD graduation project on sufficiency, developed in collaboration with CirCollab. It helps users explore repair, borrowing, and buying second-hand as alternatives to buying new products. The goal is a realistic, testable high-fidelity prototype. The student is the primary developer and favors simple, understandable solutions.

## 2. Current tech stack

- Nuxt 4.7.0, Vue 3.5.46, and Vue Router 5.5.3 (npm lockfile versions). UI logic uses Vue single-file components and JavaScript with `<script setup>`.
- `@nuxt/icon` 2.6.3 in SVG mode with the local Tabler icon set. Nuxt DevTools are enabled.
- Plain CSS and local TTF fonts. `nuxt.config.ts` holds framework configuration, and `tsconfig.json` references Nuxt-generated TypeScript configs.
- npm scripts provide `dev`, `build`, `generate`, and `preview`. The README is the Nuxt starter guide.

## 3. File and folder structure

| Location | Role |
| --- | --- |
| `app/app.vue` | Renders `NuxtPage` inside `NuxtLayout` and imports the global CSS. |
| `app/layouts/default.vue` | Wraps page content in the shared app shell with header and footer. |
| `app/pages/` | Home, situation and suggestion pages, plus empty repair route files. |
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
| `/repareren`, `/repareren/:slug`, `/repareren/:slug/reviews` | Paths implied by three empty Vue files under `app/pages/repareren/`. These are scaffolds without implemented views. |
| `/sessies/:id` | Linked from mock search history. There is no matching page file. |

## 5. Implemented features

- Home shows an illustrated hero, previous-session cards, and a progress grid. The cards and counters display static examples.
- Focusing the item input switches to search mode, changes the placeholder, shows mock search history and an “Annuleren” button, and hides the hero artwork, activity sections, and footer. Cancel exits search mode and blurs the input.
- Search mode uses the browser View Transitions API when available, with an immediate state update as fallback. The page disables the view-transition animation for reduced motion.

## 6. Features in progress

- The “Start een nieuwe sessie” input accepts text, but has no query binding, filtering, submit handler, or navigation into a session flow.
- Situation and suggestion screens contain only headings. Repair listing, detail, and review files are empty. Borrowing and second-hand are part of the project brief and have no implemented flows.
- Session history, progress counts, and footer navigation are visual placeholders. Footer links point to `#`, as does “Alle sessies”. Previous-session cards have empty link targets.

## 7. Reusable components

- `AppHeader.vue` renders an empty header.
- `AppFooter.vue` renders a sticky, translucent bottom bar with Home, Sessies, and Profiel items. Its global CSS hides it when a preceding page element matches `main.searching`.
- The Nuxt `Icon` component supplies Tabler icons. The search field, history rows, session cards, and progress tiles are inline in the home page.

## 8. State management and data flow

- Home owns a local `searching` ref. Focus and cancel call `setSearching()`, which updates the ref and waits for Vue's DOM update with `nextTick()` when using view transitions. The ref drives conditional markup and the `searching` class. CSS handles the layout and footer visibility.
- The input value stays in the DOM. Cancel blurs the input and leaves the text in place while the page remains mounted.
- A local history array supplies IDs and labels to `NuxtLink`. Session and progress examples are literal template markup. There is no shared store, cross-page session state, persistence, or application backend.

## 9. Styling conventions and design tokens

- `reset.css` handles baseline styling and includes a `.visually-hidden` utility. `general.css` contains global typography, scrollbars, and `:root` tokens. `fonts.css` loads Cal Sans Bold for headings and Cal Sans Text UI for interface copy.
- The centered desktop shell is 393px wide with an 852px minimum height. At widths of 600px or less it uses `100vw` and a `100dvh` minimum height.
- The palette uses warm neutrals for canvas, surfaces, and text (`--neutral-200` `#F4EDDD`, `--neutral-100` `#FFFDF6`, `--neutral-900` `#31271C`), with blue `#0084DD`, light blue `#CDEBFF`, and green, yellow, and pastel tokens.
- Shared padding uses `--inline-padding` (1rem) and `--block-padding` (2rem). Type sizes use `--h1-size`, `--h2-size`, `--h3-size`, `--p-size`, and `--small-text`. Home styles are mostly scoped, with global view-transition rules.

## 10. Mock data and external integrations

- Search history is a four-item array in `app/pages/index.vue` with Waterkoker, Telefoon, Oortjes, and Wasmachine.
- Both previous-session cards repeat the same kettle repair example, provider, and relative time. All four progress tiles show “3 items” and “Gerepareerd”.
- Home loads `blue-noise.png` and `floating-items-fs.png` locally. There are no application API calls, live provider results, or third-party service integrations in the source.

## 11. Known issues and limitations

- The implemented interaction ends at search mode. History links lead to an undefined session route, and the other placeholder links do not open their named screens.
- Global `.small-text` uses undefined `--small-text-size`. The defined token is `--small-text`, which the session timestamps already use.
- The home search input has a visually hidden label. The reset removes native input outlines, and the page styles supply no dedicated focus outline.
- This snapshot is based on source inspection. Build and browser behavior were not verified, and there is no test suite or test script in the project.

## 12. Last updated

2026-12-04
