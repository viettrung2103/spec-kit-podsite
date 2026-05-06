# Page Contracts

This contract document defines the expected static page structure and episode data for the podcast website.

## Page Contract: Homepage

- Path: `/`
- Must include:
  - featured episode title
  - featured episode summary
  - featured episode link to the episode detail page
  - global navigation to Episodes, About, and FAQ

## Page Contract: Episode List

- Path: `/episodes`
- Must include:
  - list of 20 mocked episodes
  - each item must display episode number, title, and short summary
  - each episode item must link to `/episodes/[id]`

## Page Contract: Episode Detail

- Path: `/episodes/[id]`
- Must include:
  - episode title
  - episode number
  - episode date
  - episode summary or description
  - mocked audio placeholder or player section
  - fallback text for missing optional metadata

## Page Contract: About

- Path: `/about`
- Must include:
  - podcast overview
  - host information
  - a clear visual layout for the brand

## Page Contract: FAQ

- Path: `/faq`
- Must include:
  - at least four question-and-answer pairs
  - a scannable format for easy reading

## Data Contract: Episode

- `id`: string
- `title`: string
- `episodeNumber`: number
- `date`: string
- `summary`: string
- `description`: string
- `coverImage`: string
- `audioUrl?`: string
- `duration?`: string
