# Research: Modern Podcast Website

## Purpose

Capture the discovery findings, assumptions, and design tradeoffs for building a static Next.js podcast website with mocked episode data.

## Problem

Build a sleek podcast website with a featured landing page, episode detail pages, About page, FAQ page, and an episode listing of 20 mocked episodes. The site should be responsive, visually polished, and static-first, with no database or live podcast feed integration.

## Scope

- Target: static web site built with Next.js static export
- Pages: landing, episode library, episode detail, About, FAQ
- Data: 20 mocked episodes stored locally or embedded as static content
- Styling: modern, sleek, responsive for mobile and desktop
- Constraints: no runtime backend, no database, no external feed data

## Key Decisions

- Use Next.js for static site generation because it supports clean routing, `getStaticProps`, and `getStaticPaths` for static content.
- Keep episode data local and mocked to satisfy the no-database requirement and make the site self-contained.
- Prioritize static rendering so the site works without runtime server dependencies.
- Use shared components for navigation, episode cards, and layout to keep the design consistent.

## Alternatives Considered

- Static HTML/CSS only: simpler, but Next.js gives better routing and page generation while still supporting static export.
- Using a CMS or feed integration: rejected because the feature explicitly requires mocked data and no live podcast feed.
- Client-side data fetching: rejected in favor of build-time static generation for better performance and alignment with the constitution.

## Risks and Mitigations

- Risk: The design could rely on runtime interactivity and violate the static delivery principle.
  - Mitigation: Build pages with static markup first and add only progressive enhancement.
- Risk: Episode routing could be overcomplicated by dynamic segments.
  - Mitigation: Use `getStaticPaths` with local episode IDs for a simple static generation flow.
- Risk: The mock dataset could become inconsistent across pages.
  - Mitigation: Keep a single canonical `src/data/episodes.ts` module or JSON file for all episode data.

## Open Questions

- Should the episode detail pages include a real audio player UI or only a styled placeholder? The plan assumes a mocked player placeholder is sufficient.
- Which styling system is preferred? The plan suggests Tailwind or plain CSS as static-friendly options.

## Outcome

This research supports a full static site implementation using Next.js, with strong alignment to the static constitution and minimal external dependencies.
