# Resume Optimizer

A single-page app that analyzes your resume against a job posting using the Claude API. Upload your resume (PDF or DOCX), paste the job description, and get a **relevance map**, an **optimized resume** tailored to the role, and a **gap analysis** with a concrete one-week action plan to close the top gaps.

![Resume Optimizer UI](docs/resume-optimizer-UI.png)

### After clicking "Analyze My Resume"

| Relevance Map | Gap Analysis | Action Plan |
|---------------|--------------|-------------|
| ![Relevance Map](docs/resume-optimizer-revevance-map.png) | ![Gap Analysis](docs/resume-optimizer-gap-analysis.png) | ![Action Plan](docs/resume-optimizer-action-plan.png) |

## Prerequisites

- **Node.js 18+**
- **Anthropic API key** ([create one here](https://console.anthropic.com/))

## Setup

1. Clone the repo and install dependencies:

   ```bash
   npm install
   ```

2. Copy the example env file and add your API key:

   ```bash
   cp .env.local.example .env.local
   ```

   Edit `.env.local` and set `ANTHROPIC_API_KEY=your_key_here`.

3. Run the dev server:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

### Access from other devices on your network

1. Run `npm run dev` (the server listens on all interfaces via `--hostname 0.0.0.0`).
2. On this PC, run `ipconfig` (Windows) or `ifconfig` (Mac/Linux) and note your **IPv4 address** (e.g. `192.168.1.105`).
3. On the other device (same Wi‑Fi/LAN), open a browser and go to **`http://YOUR_IP:3000`** (e.g. `http://192.168.1.105:3000`).

## How It Works

1. **Relevance Map** — Ranks your experiences (high / medium / supporting) and explains how each matches the role so you know what to lead with.

2. **Optimized Resume** — A rewritten version of your resume for this specific job: reordered bullets, stronger verbs, and job-relevant keywords. No invented experience; all facts and dates are preserved.

3. **Gap Analysis & One-Week Plan** — Identifies missing skills or experience by priority (critical / moderate / minor) and gives a day-by-day project plan (7 days) to demonstrate the top gaps, with options to extend an existing project or build something new.

You can download the optimized resume as `.txt` and the gap analysis + plan as `.md`.

## MVP Scope

This app intentionally does **not** include: user accounts or auth, a database or server-side storage, ATS scoring, cover letter generation, multi-job tracking or history, or deployment/Docker config. Session-only use, no persistence.
