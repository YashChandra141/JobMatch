# JobMatch

Resume-powered job finder for software roles. Upload your resume, search by role or domain (SDE, AI/ML, DevOps, and more), and get ranked matches from remote job boards in seconds.

![Next.js](https://img.shields.io/badge/Next.js-16.2.6-black)
![Bun](https://img.shields.io/badge/Bun-1.3+-000)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)

## Features

- **Resume upload** — PDF, DOCX, or TXT (max 5 MB); local skill extraction plus optional NVIDIA NIM boost
- **Domain browse** — 10 software domains (SDE, AI/ML, DevOps, Mobile, Data, Security, and more)
- **Smart search** — Query + filters (match score, role focus, remote/hybrid)
- **Match scoring** — Rank jobs 0–100% from resume skills, query, and domain keywords
- **Job detail** — Full description, skills, match analysis, apply link
- **Dashboard** — Top matches and profile strength after resume upload

## Pages

| Route | Description |
|-------|-------------|
| `/` | Landing — hero, search, resume dropzone, domain grid |
| `/search` | Matches — sidebar filters + ranked job cards |
| `/job/[id]` | Job detail — description, match analysis, apply |
| `/dashboard` | History — welcome, top matches, profile strength |

## Tech stack

| Layer | Technology |
|-------|------------|
| Runtime | [Bun](https://bun.sh) |
| Framework | [Next.js 16.2.6](https://nextjs.org) (App Router, Turbopack) |
| UI | [shadcn/ui](https://ui.shadcn.com), Tailwind CSS v4 |
| Motion | [framer-motion](https://www.framer.com/motion/), [GSAP](https://gsap.com/), [motion](https://motion.dev/) |
| Fonts | [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) (headings), [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) (body) |
| Resume parsing | `pdf-parse`, `mammoth` |
| AI (optional) | NVIDIA NIM via OpenAI-compatible API |

## Job data sources

| Source | API key | Notes |
|--------|---------|--------|
| [Remotive](https://remotive.com) | No | Remote software jobs |
| [Arbeitnow](https://www.arbeitnow.com) | No | EU/global listings |
| [Adzuna](https://developer.adzuna.com) | Optional | Broader geo coverage |
| LinkedIn (via [JSearch](https://rapidapi.com/letscrape-6bRBa3QguO5/api/jsearch)) | `RAPIDAPI_KEY` | Filtered LinkedIn apply links |
| X / Twitter (via JSearch) | `RAPIDAPI_KEY` | X/Twitter employer listings |

Without any API keys, **Remotive** and **Arbeitnow** still return results.

## Getting started

### Prerequisites

- [Bun](https://bun.sh) 1.3+
- Node.js 20+ (if not using Bun exclusively)

### Install and run

```bash
git clone <your-repo-url>
cd f
bun install
cp .env.example .env.local
bun dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

Copy [`.env.example`](.env.example) to `.env.local`:

```env
# Optional — richer resume parsing (skills, titles, seniority)
NVIDIA_API_KEY=
NIM_MODEL=meta/llama-3.1-8b-instruct

# Optional — more job listings by region
ADZUNA_APP_ID=
ADZUNA_APP_KEY=

# Optional — LinkedIn + X (Twitter) jobs
RAPIDAPI_KEY=
```

| Variable | Required | Description |
|----------|----------|-------------|
| `NVIDIA_API_KEY` | No | [NVIDIA NIM](https://build.nvidia.com) API key for resume AI boost |
| `NIM_MODEL` | No | Model ID (default: `meta/llama-3.1-8b-instruct`) |
| `ADZUNA_APP_ID` | No | Adzuna application ID |
| `ADZUNA_APP_KEY` | No | Adzuna application key |
| `RAPIDAPI_KEY` | No | [JSearch on RapidAPI](https://rapidapi.com/letscrape-6bRBa3QguO5/api/jsearch) |

## Scripts

```bash
bun dev      # Start development server (Turbopack)
bun run build   # Production build
bun start    # Start production server
bun run lint    # Run ESLint
```

## API reference

### `POST /api/resume/parse`

Upload a resume for parsing.

**Request:** `multipart/form-data` with field `file` (PDF, DOCX, or TXT).

**Response:**

```json
{
  "skills": ["react", "typescript", "python"],
  "jobTitles": ["Software Engineer"],
  "yearsHint": 3,
  "seniority": "mid",
  "summary": "...",
  "rawTextPreview": "..."
}
```

### `POST /api/jobs/search`

Search and rank jobs.

**Request body:**

```json
{
  "query": "software engineer",
  "domains": ["sde", "ai-ml"],
  "remote": true,
  "resumeProfile": {
    "skills": ["react", "node"],
    "jobTitles": ["Full Stack Developer"]
  }
}
```

**Response:**

```json
{
  "jobs": [
    {
      "id": "remotive-123",
      "title": "Senior Backend Engineer",
      "company": "Example Co",
      "location": "Remote",
      "remote": true,
      "url": "https://...",
      "description": "...",
      "tags": ["go", "kubernetes"],
      "source": "remotive",
      "matchScore": 87,
      "matchedSkills": ["go", "kubernetes"]
    }
  ],
  "total": 42,
  "sources": ["remotive", "arbeitnow"]
}
```

## Project structure

```
app/
  page.tsx              # Landing (Browse)
  search/page.tsx       # Matches
  job/[id]/page.tsx     # Job detail
  dashboard/page.tsx    # History / dashboard
  api/
    resume/parse/       # Resume upload API
    jobs/search/        # Job search API
components/
  layout/               # Header, footer, grid background
  jobs/                 # Job cards, filters, dropzone
  aceternity/           # Hero effects, bento grid
  motion/               # GSAP hero, stagger animations
  ui/                   # shadcn components
lib/
  domains.ts            # Domain taxonomy
  resume-parser.ts      # Local + NIM resume parsing
  match-scorer.ts       # Job ranking algorithm
  job-providers/        # Remotive, Arbeitnow, Adzuna, LinkedIn, X
```

## How matching works

Each job receives a **0–100 match score** based on:

| Signal | Weight |
|--------|--------|
| Query match in title | 25% |
| Domain keyword hits | 25% |
| Resume skill overlap (Jaccard) | 35% |
| Remote / filter preference | 15% |

## Attribution

Job listings are aggregated from third-party APIs. Please credit:

- [Remotive](https://remotive.com)
- [Arbeitnow](https://www.arbeitnow.com)

When using JSearch, listings may include LinkedIn and other sources subject to their respective terms.

## License

Private project — add your license here.
