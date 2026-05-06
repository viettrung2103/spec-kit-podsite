# Quickstart: Modern Podcast Website

## Goals

Set up the local development environment, run the site locally, and validate a production static export.

## Prerequisites

- Node.js 18+ installed
- npm or yarn available
- A terminal at the repository root

## Installation

```bash
cd /Users/mac/Programming/podsite
npm install
```

## Development Mode

```bash
npm run dev
```

Then open `http://localhost:3000`.

## Static Build and Export

```bash
npm run build
```

Verify the exported site in `out/`.

## Validation

- Confirm `/` renders the featured episode section.
- Confirm `/episodes` lists 20 mocked episodes.
- Confirm `/episodes/[id]` renders episode details for multiple IDs.
- Confirm `/about` renders the podcast and host information.
- Confirm `/faq` renders at least four FAQ entries.

## Notes

This project is designed as a static Next.js site with mocked episode data. No database or external podcast feed is required.
