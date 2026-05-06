# Data Model: Modern Podcast Website

## Primary Entities

### Episode

Represents a single mocked podcast episode.

- `id: string` — unique identifier used in the URL and static paths
- `title: string` — episode title
- `episodeNumber: number` — sequential episode number
- `date: string` — publish date, e.g. `2026-05-05`
- `summary: string` — short summary shown in listings and featured sections
- `description: string` — full description or show notes for the episode detail page
- `coverImage: string` — path or URL to the episode cover image
- `audioUrl?: string` — optional placeholder or demo audio source
- `duration?: string` — optional episode duration text
- `guests?: string[]` — optional guest names
- `tags?: string[]` — optional tags or categories

### Page

Represents the static page metadata and content structure.

- `path: string` — route path, e.g. `/`, `/episodes`, `/episodes/[id]`, `/about`, `/faq`
- `title: string` — page title used for metadata and headings
- `description: string` — short description of the page purpose

## Relationships

- `Episode` is used by: homepage featured section, episode listing, and episode detail pages.
- `Page` is the static route contract for content delivery.

## Data Flow

- `src/data/episodes.ts` exports the full episode dataset.
- `src/pages/episodes/index.tsx` reads the dataset to render the episode library.
- `src/pages/episodes/[id].tsx` uses the dataset with `getStaticPaths` and `getStaticProps`.
- `src/pages/index.tsx` selects one featured episode from the dataset.

## Notes

This data model is intentionally simple and mocked to keep the site self-contained. No external storage or runtime database is required.
