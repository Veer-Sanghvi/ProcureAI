<p align="center">
  <img src="assets/readme/banner.png" alt="ProcureAI: an exploded hydraulic actuator assembly with numbered item balloons next to a bill of materials card listing the demo BOM's eight lines" width="1280" height="400">
</p>

# ProcureAI

Bill of Materials cost intelligence for engineering students and small project teams. Paste or upload a BOM and ProcureAI streams back a per-line cost estimate, supplier hints, a cost breakdown, procurement risks and a revision-to-revision comparison. Built on Next.js 14 and the Vercel AI SDK.

<p>
  <img src="https://img.shields.io/badge/Next.js-14_App_Router-fff?style=flat-square&logo=next.js&logoColor=white&labelColor=141415&color=141415" alt="Next.js 14 App Router" height="20">
  <img src="https://img.shields.io/badge/Vercel_AI_SDK-streamObject-C6F432?style=flat-square&labelColor=141415" alt="Vercel AI SDK, streamObject" height="20">
  <img src="https://img.shields.io/badge/model-OpenAI_gpt--4o-A3A3A6?style=flat-square&labelColor=141415" alt="Model: OpenAI gpt-4o" height="20">
  <img src="https://img.shields.io/badge/TypeScript-strict-A3A3A6?style=flat-square&logo=typescript&logoColor=white&labelColor=141415" alt="TypeScript" height="20">
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-A3A3A6?style=flat-square&logo=tailwindcss&logoColor=white&labelColor=141415" alt="Tailwind CSS 4" height="20">
</p>

## What it does

| Feature | Detail |
|---|---|
| CSV upload | Map your spreadsheet's columns onto the BOM fields (part number, description, quantity, unit, material, notes). |
| Manual entry | Add BOM rows by hand; rows are dynamic. |
| Paste from a spreadsheet | Paste cells straight in and ProcureAI parses them. |
| Streaming analysis | Unit cost, total cost, confidence, common suppliers and lead time stream in per line as the model works. |
| Cost breakdown | A chart by category plus the top cost drivers. |
| Alternatives and risks | AI-suggested alternatives and procurement risks surfaced per BOM. |
| Compare mode | Two BOM revisions side by side. |
| Export | CSV export and a printable procurement summary. |
| Demo BOM | A hydraulic actuator assembly (cylinder, solenoid valve, pressure sensor, 6061 mounting plate, PLC module, M6 fasteners, 6 mm tubing and elbow fittings) with one-click analysis. |

The banner above shows that demo BOM, exploded, with its eight line items numbered to match the card. The quantities and materials are the demo rows from `src/lib/procureai.ts`; the cost columns are left blank on purpose, since those come from the model at run time.

## Stack

- Next.js 14 App Router.
- Vercel AI SDK with `streamObject` and Zod schemas for the BOM result.
- OpenAI `gpt-4o`.
- TypeScript.
- Tailwind CSS.
- Framer Motion.
- Recharts.
- shadcn/ui plus selected 21st.dev components.
- Papa Parse for CSV.

## Quick start

1. Install dependencies.

   ```bash
   npm install
   ```

2. Add `.env.local` in the project root.

   ```env
   OPENAI_API_KEY=your_key_here
   ```

3. Run the dev server and open `http://localhost:3000`.

   ```bash
   npm run dev
   ```

Scripts from `package.json`:

| Script | What it runs |
|---|---|
| `npm run dev` | `next dev` |
| `npm run build` | `next build` |
| `npm run start` | `next start` |
| `npm run lint` | `eslint` |

## Project layout

| Path | Purpose |
|---|---|
| `src/app/page.tsx` | The app page. |
| `src/app/api/analyze/route.ts` | Streams the BOM analysis. |
| `src/app/api/compare/route.ts` | Streams the side-by-side comparison. |
| `src/lib/procureai.ts` | BOM schemas, field labels, the demo BOM and row sanitising. |
| `src/components/procureai/procureai-app.tsx` | The ProcureAI UI. |
| `src/components/ui/` | shadcn/ui and 21st.dev components. |
| `assets/readme/` | The banner above and the three.js scene that renders it. |

## Deploy

The repo carries a `vercel.json` with the Next.js framework preset (`npm install`, `npm run build`, `npm run dev`). Set `OPENAI_API_KEY` in the project's environment variables and deploy as a standard Next.js app.
