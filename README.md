# Abdul Saboor Arif - Portfolio

Personal portfolio for **Abdul Saboor Arif**, a Full Stack Developer and AI Automation Engineer. The site presents full-stack web work, AI agents, chatbots, voice AI, and automation projects.

**Live:** https://portfolio-website-weld-beta.vercel.app

## Features

- Responsive dark/light interface with the existing design system
- Home, About, Services, Featured Projects, Experience, and Contact sections
- Project cards with GitHub and live demo links
- One-click CV download (ATS-friendly, selectable-text A4 PDF)
- Contact form with FastAPI backend and email-client fallback
- SEO metadata driven by the same profile data as the CV

## Tech Stack

- **Frontend:** Next.js 16, React 19, TypeScript, Tailwind CSS 4, lucide-react, jsPDF
- **Backend:** Python, FastAPI, Pydantic, Uvicorn
- **DevOps:** Docker, Docker Compose

## Project Structure

```
Portfolio-Website-/
├── frontend/
│   ├── app/                    # Next.js App Router (layout, page, globals)
│   ├── components/
│   │   ├── layout/             # Navbar, Footer
│   │   ├── sections/           # Hero, About, Work, Journey, Contact
│   │   └── ui/                 # CV button, shared social icons
│   ├── lib/
│   │   ├── profile.ts          # Single source of truth for site + CV
│   │   └── cv.ts               # A4 PDF CV generator
│   └── public/                 # Static assets
├── backend/                    # FastAPI contact API
├── docker-compose.yml
└── README.md
```

## Getting Started

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run build   # production build
npm start       # start production server
npm run lint    # eslint
```

### Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python main.py
```

The API runs at http://localhost:8001 with docs at `/docs`.

Set `NEXT_PUBLIC_API_URL` in the frontend environment to point at a deployed backend. When it is not set in production, the contact form opens the visitor's email client with the message prefilled.

## Updating Content

All portfolio and CV content lives in `frontend/lib/profile.ts`:

- profile, title, location, email, links
- services and skill categories
- projects (title, description, tags, GitHub/live links)
- experience and education
- CV summary, project selection, and filename

Update that file once and both the website and the generated CV stay in sync.

## CV Download

`frontend/lib/cv.ts` builds a single-column, text-based A4 PDF with standard fonts, selectable text, clickable links, and page numbering. No screenshot or canvas rendering is used.

```ts
import { downloadCV } from '@/lib/cv';

await downloadCV();
```

## Deployment

- **Frontend:** Vercel (root directory `frontend`)
- **Backend:** Railway, Render, or any FastAPI host
- **Docker:** `docker-compose up --build`

## Author

**Abdul Saboor Arif**

- GitHub: [@AbdulSaboorArif](https://github.com/AbdulSaboorArif)
- LinkedIn: [Abdul Saboor Arif](https://www.linkedin.com/in/abdulsaboor-arif/)
- Email: abdulsaboorarif73@gmail.com
- Location: Karachi, Sindh, Pakistan
