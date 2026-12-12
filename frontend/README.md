# Portfolio Frontend

Next.js frontend for Abdul Saboor Arif's portfolio.

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript (strict)
- Tailwind CSS 4
- lucide-react
- jsPDF (CV generation)
- Inter via `next/font`

## Structure

```
frontend/
├── app/
│   ├── layout.tsx          # Root layout and SEO metadata
│   ├── page.tsx            # Home page
│   └── globals.css         # Design system and Tailwind imports
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── About.tsx       # About, Services, and Tools
│   │   ├── Work.tsx        # Featured projects
│   │   ├── Journey.tsx     # Experience and education
│   │   └── Contact.tsx
│   └── ui/
│       ├── CVButton.tsx
│       └── SocialIcons.tsx
├── lib/
│   ├── profile.ts          # Single source of truth
│   └── cv.ts               # ATS-friendly PDF generator
└── public/
```

## Scripts

```bash
npm run dev      # development server
npm run build    # production build
npm start        # production server
npm run lint     # eslint
```

## Content

Edit `lib/profile.ts` to update every section and the generated CV. The CV project list is controlled by `profile.cv.projectIds`.

## Contact Form

The form posts to `NEXT_PUBLIC_API_URL` when configured. In development it defaults to `http://localhost:8001`. In production, if no API URL is set, it opens the visitor's email client with the message prefilled.

## Deployment

Deploy with Vercel using `frontend` as the root directory. No frontend environment variables are required, but setting `NEXT_PUBLIC_API_URL` enables the hosted contact API.
