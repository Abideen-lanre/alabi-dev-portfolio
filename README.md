# Alabi.Dev

Portfolio and project case studies for Abideen Alabi (Alabi.Dev), built with Next.js App Router, Tailwind CSS, and Framer Motion. The contact form posts to Formspree when configured and falls back to a pre-filled email draft otherwise.

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Open `http://localhost:3000` in your browser. Create a `.env.local` file for local environment variables.

## Environment variables

Copy `.env.example` to `.env.local` and fill in the values you need:

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_FORM_ENDPOINT` | Formspree form endpoint URL (for example `https://formspree.io/f/<id>`). When empty, the contact form falls back to a pre-filled `mailto:` link. |
