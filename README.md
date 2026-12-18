# Monocle Designs website

Custom Next.js site for [Monocle Designs](https://www.monocledesigns.com.au/) (Richie Stevens) — replacing the current Wix site. Content is managed in Sanity; UI is shadcn/ui (Radix) and ready for [Shadcnblocks](https://www.shadcnblocks.com/).

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS v4
- shadcn/ui with Radix (`radix-nova`) + `@shadcnblocks` registry
- Sanity CMS (embedded Studio at `/studio`)

## Local setup

```bash
npm install
cp .env.example .env.local
```

Fill in Sanity values in `.env.local` (create the project under Richie’s account if possible, add yourself as admin):

- `NEXT_PUBLIC_SANITY_PROJECT_ID`
- `NEXT_PUBLIC_SANITY_DATASET` (usually `production`)

```bash
npm run dev
```

- Site: http://localhost:3847  
- Studio: http://localhost:3847/studio  

## Shadcnblocks

`components.json` already includes the `@shadcnblocks` registry. Add blocks with:

```bash
npx shadcn@latest add @shadcnblocks/theme/shadcnblocks
npx shadcn@latest add @shadcnblocks/hero1
```

## Working files (not in git)

`working/` is gitignored for local-only material:

- `working/currentcontent.md` — capture of the live Wix content
- `working/sitemap-draft.md` — proposed IA / routes
- photo grade WIP, client notes, etc.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Dev server |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript |

## Ownership / handoff

Prefer GitHub, Vercel, and Sanity under Richie’s accounts with you as collaborator/admin. At handoff: confirm his logins, remove your access, rotate tokens.
