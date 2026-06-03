# Next-Gen Learning Dashboard

A modern student learning dashboard built with Next.js, Tailwind CSS, Supabase, and Framer Motion.

## Features

- Dynamic course cards fetched from Supabase
- Animated progress bars
- Interactive sidebar navigation
- Activity tracking tile
- Loading skeletons
- Responsive Bento Grid layout
- Dark mode UI

## Tech Stack

- Next.js (App Router)
- Tailwind CSS
- Supabase
- Framer Motion
- Lucide React

## Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_URL=your_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key
```

## Run Locally

```bash
npm install
npm run dev
```

## Architecture

- Server Components fetch course data from Supabase.
- Client Components handle animations and interactions.
- Reusable components are used for HeroTile, ActivityTile, Sidebar, and CourseCard.

## Deployment

Deploy using Vercel and add the required environment variables.