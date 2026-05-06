# Tasks: Modern Podcast Website

**Input**: Design documents from `/specs/001-modern-podcast-site/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, quickstart.md, contracts/

## Phase 1: Setup (Shared Infrastructure)

- [x] T001 Create the Next.js project structure with `src/pages`, `src/components`, `src/data`, `src/styles`, and `src/utils`
- [x] T002 Create or update root configuration files: `package.json`, `next.config.js`, `tsconfig.json`, and `postcss.config.js` as needed for static export
- [x] T003 [P] Install Next.js, React, React DOM, and styling dependencies in `package.json`
- [x] T004 [P] Add global styles and responsive base layout in `src/styles/globals.css` and `src/components/Layout.tsx`

---

## Phase 2: Foundational (Blocking Prerequisites)

- [x] T005 Define the mocked episode dataset in `src/data/episodes.ts` per data-model.md
- [x] T006 Create shared navigation and header components in `src/components/Navigation.tsx`
- [x] T007 Create reusable episode presentation components in `src/components/EpisodeCard.tsx` and `src/components/FeaturedEpisode.tsx`
- [x] T008 Add utility helpers in `src/utils/episode-utils.ts` for static path generation and episode lookup
- [ ] T009 Configure Next.js static rendering support in `next.config.js` and verify `npm run build` produces exported static output in `out/`

---

## Phase 3: User Story 1 - Discover the featured episode (Priority: P1) 🎯 MVP

**Goal**: Build the homepage with a featured episode hero section.

**Independent Test**: Open `/` and verify the featured episode is displayed with title, summary, call to action, and link to the episode page.

- [x] T010 [P] [US1] Implement the homepage page in `src/pages/index.tsx`
- [x] T011 [US1] Add the featured episode section in `src/components/FeaturedEpisode.tsx`
- [x] T012 [US1] Add homepage-specific styles in `src/styles/globals.css` or `src/components/FeaturedEpisode.tsx`
- [x] T013 [US1] Wire the featured episode link to the episode detail route in `src/pages/index.tsx`

---

## Phase 4: User Story 2 - Browse episode details (Priority: P1)

**Goal**: Build the episode detail page and dynamic routing.

**Independent Test**: Open `/episodes/[id]` and verify episode metadata renders correctly.

- [x] T014 [US2] Implement the dynamic episode detail page in `src/pages/episodes/[id].tsx`
- [x] T015 [US2] Use `getStaticPaths` and `getStaticProps` in `src/pages/episodes/[id].tsx` for static generation
- [x] T016 [US2] Add a mocked audio placeholder and show notes section in `src/pages/episodes/[id].tsx`
- [x] T017 [US2] Ensure the episode detail page uses fallback text for any missing optional metadata

---

## Phase 5: User Story 3 - Learn about the podcast and host (Priority: P2)

**Goal**: Build the About page with podcast and host information.

**Independent Test**: Open `/about` and verify the About content renders correctly.

- [x] T018 [US3] Create the About page in `src/pages/about.tsx`
- [x] T019 [US3] Add host profile and podcast overview content to `src/pages/about.tsx`
- [x] T020 [US3] Style the About page for responsive mobile and desktop layouts in `src/styles/globals.css`

---

## Phase 6: User Story 4 - Find quick answers on the FAQ page (Priority: P2)

**Goal**: Build the FAQ page with scannable questions and answers.

**Independent Test**: Open `/faq` and verify at least four Q&A pairs are displayed.

- [x] T021 [US4] Create the FAQ page in `src/pages/faq.tsx`
- [x] T022 [US4] Add at least four question-and-answer items to `src/pages/faq.tsx`
- [x] T023 [US4] Style the FAQ page for readability on mobile and desktop in `src/styles/globals.css`

---

## Phase 7: User Story 5 - Review the episode library (Priority: P3)

**Goal**: Build the episode index page showing all 20 mocked episodes.

**Independent Test**: Open `/episodes` and verify 20 episode cards are visible with title, number, and summaries.

- [x] T024 [US5] Implement the episode library page in `src/pages/episodes/index.tsx`
- [x] T025 [US5] Render the `EpisodeList` component and ensure it displays all 20 mocked episodes
- [x] T026 [US5] Verify each episode card links to the correct `src/pages/episodes/[id].tsx` detail page
- [x] T027 [US5] Style the episode listing for responsive layout in `src/styles/globals.css`

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Validate the full static site experience and finalize quality.

- [x] T028 [P] Create 404 fallback page in `src/pages/404.tsx`
- [x] T029 [P] Add or refine responsive navigation and layout behavior in `src/components/Navigation.tsx` and `src/styles/globals.css`
- [x] T030 [P] Run the static build validation in the repository root using `package.json` scripts per quickstart.md
- [x] T031 [P] Update `README.md` with instructions for running and previewing the static site
- [x] T032 [P] Fix any visual or accessibility issues found during manual review of homepage, episode detail, About, FAQ, and episode list pages
- [x] T033 [P] Validate all pages against contracts/page-contracts.md for structure and data compliance

---

## Dependencies & Execution Order

- **Phase 1**: Can start immediately
- **Phase 2**: Depends on Phase 1
- **Phase 3+**: Depends on Phase 2
- **Phase 8**: Depends on completed user story implementations

## Parallel Opportunities

- `T003`, `T004`, and `T007` can run in parallel during setup
- `T010`, `T014`, `T018`, `T021`, and `T024` are story-specific and can proceed once foundational tasks are complete
- `T028`, `T029`, `T030`, `T031`, and `T032` can run in parallel as cross-cutting polish tasks
