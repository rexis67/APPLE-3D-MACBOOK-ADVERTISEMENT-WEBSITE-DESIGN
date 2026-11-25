# MacBook Air 13" with M4 — Interactive Product Showcase

An interactive, responsive product showcase website for **Apple's MacBook Air 13" with M4**, built with Next.js 16, React 19, Tailwind CSS v4, GSAP, Framer Motion, and Lenis smooth scrolling.

## Key Features

- **Pinned Scrollytelling & 360° Finishes**: Smooth canvas frame-sequence engineering disassembly and interactive finish switcher (Sky Blue, Silver, Starlight, Midnight).
- **M4 Architecture & Generational Comparator**: Interactive benchmarks comparing M1, M2, and M4 performance.
- **Apple Intelligence Playground & AI Chatbot**: Floating **"Ask Apple Intelligence"** assistant (`/api/chat`) to answer product questions, compare specs, and guide users.
- **Interactive Hardware Configurator**: Customize memory (16 GB – 32 GB), storage (256 GB – 2 TB), and finish with live pricing, shareable build codes (`/api/builds`), and simulated Apple Pay checkout (`/api/checkout`).
- **Customer Reviews, Feedback & Queries**: Live community section (`/api/feedback`) where visitors can submit star-rated product reviews, feedback, or general queries and vote entries as helpful.

## Tech Stack

- **Framework**: Next.js 16 (App Router, Turbopack)
- **Language**: TypeScript & React 19
- **Styling**: Tailwind CSS v4
- **Animations**: GSAP, Framer Motion, Lenis
- **API & Persistence**: Next.js Route Handlers (`/api/chat`, `/api/feedback`, `/api/builds`, `/api/checkout`) backed by `data/store.json` (with automatic temp-directory fallback on serverless hosts)

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build

```bash
npm run build
npm run start
```

## Deployment (Vercel)

1. Push this repository to a **public** GitHub repository.
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Click **Deploy** (no environment variables are required).
