# Podsite — Modern Podcast Website

A sleek, static podcast website built with Next.js featuring a curated collection of 20 episodes, responsive design, and fast page loads.

## Features

- **Homepage** with featured episode hero section
- **Episode Library** displaying all 20 episodes with summaries
- **Episode Detail Pages** with show notes and metadata
- **About Page** with podcast and host information
- **FAQ Page** with common questions
- **Responsive Design** optimized for mobile and desktop
- **Static Export** for fast, deployable hosting

## Tech Stack

- **Framework**: Next.js 14 with TypeScript
- **Styling**: CSS with responsive design
- **Build**: Static site generation (SSG)
- **Deployment**: Static files ready for any hosting provider

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd podsite
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

Build the static site:

```bash
npm run build
```

The static files will be generated in the `out/` directory because the project is configured for static export.

### Preview Production Build

To preview the exported site locally, you can use a static server:

```bash
npx serve out
```

Or deploy the `out/` directory to any static hosting service like Vercel, Netlify, or GitHub Pages.

## Project Structure

```
src/
├── components/     # Reusable React components
│   ├── Layout.tsx
│   ├── Navigation.tsx
│   ├── EpisodeCard.tsx
│   ├── FeaturedEpisode.tsx
├── data/
│   └── episodes.ts # Mock episode data
├── pages/          # Next.js pages
│   ├── index.tsx
│   ├── about.tsx
│   ├── faq.tsx
│   ├── episodes/
│   │   ├── index.tsx
│   │   └── [id].tsx
│   └── _app.tsx
├── styles/
│   └── globals.css # Global styles
└── utils/
    └── episode-utils.ts # Helper functions
```

## Pages

- `/` — Homepage with featured episode
- `/episodes` — Episode library (all 20 episodes)
- `/episodes/[id]` — Individual episode detail pages
- `/about` — About the podcast and host
- `/faq` — Frequently asked questions
- `/404` — Custom 404 page

## Data

The site uses mock episode data stored in `src/data/episodes.ts` with 20 sample episodes including titles, summaries, metadata, and placeholder images.

## Deployment

The site is configured for static export, making it easy to deploy to any static hosting provider. Simply upload the contents of the `out/` directory after building.

From the repository root:

```bash
npm install
npm run dev
```

Then open `http://localhost:3000` to preview the site.

To build the static site:

```bash
npm run build
```

The exported static files will be written to `out/`.
