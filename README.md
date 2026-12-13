# HIDDEN STREAMS

**Conversations that transform.**  
*Real talks uncover deep truths and healing begins to flow.*

Official digital media web platform for **Hidden Streams**, a Ghanaian podcast and conversations brand exploring relationships, faith, personal growth, purpose, calling, and contemporary society.

## Tech Stack
- **React 19** + **TypeScript**
- **React Router 7**
- **Vite 8**

## Getting Started

```bash
npm install
npm run dev
```

To run type-checking and build for production:

```bash
npm run typecheck
npm run build
```

## Routes
- `/` — Homepage (Hero with ambient motion/video support, Featured Conversations, Why Hidden Streams, Latest Talks + Upcoming preview, Explore Topics, Guest Voices, Brand Philosophy, Newsletter, CTA, Footer)
- `/episodes` — Searchable and category-filterable episodes archive + upcoming conversations
- `/episodes/:slug` — Individual episode view with HD visual, YouTube watch link, sharing, and related conversations
- `/guests` & `/guests/:slug` — Guest directory and individual guest conversation profiles
- `/about` — Brand story, mission, vision, and channel milestones
- `/contact` — General enquiries, guest invitations, sponsorship, partnerships, and media collaborations (`streams.hidden@gmail.com`)
- `/donate` — Support Hidden Streams (configured via `DONATION_CONFIG` in `src/data/brand.ts`)

## Optional Media & Donation Configuration
- **Hero Background Video**: Place an `.mp4` clip in `public/videos/hero-loop.mp4` and set `HERO_MEDIA_CONFIG.videoUrl` in `src/data/brand.ts`.
- **Donation Link**: Set `DONATION_CONFIG.paymentUrl` in `src/data/brand.ts` once a verified payment portal URL is ready.
