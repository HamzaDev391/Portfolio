# Muhammad Hamza — Portfolio

A responsive, accessible portfolio for Muhammad Hamza, a Computer Science undergraduate and cross-platform application developer. The workstation-inspired interface pairs conventional section navigation with a simulated, deterministic terminal.

**Production:** [hamza-linux-portfolio.vercel.app](https://hamza-linux-portfolio.vercel.app)

## Stack

- Next.js App Router with static export
- React and strict TypeScript
- Tailwind CSS 4, with a small custom CSS design system
- Motion for React and Lucide React
- Vercel Web Analytics (cookieless page views) and Speed Insights (Core Web Vitals)
- pnpm, Vitest, Playwright and ESLint

## Local development

Requirements: Node.js 20.9 or newer and pnpm 10.

```bash
corepack pnpm install
corepack pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

Useful checks:

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm exec playwright install chromium # one-time browser setup for e2e
pnpm test:e2e
pnpm build
pnpm test:e2e:production # serves the static export from out/
```

## Content updates

Portfolio copy and project details live in [`data/portfolio.ts`](data/portfolio.ts). Project cards and terminal selectors derive from the same typed project data. Add a project there and the static case-study route is generated automatically.

Resume files belong in `public/resumes/` with these exact filenames:

- `Muhammad_Hamza_Software_Engineering_Resume.pdf`
- `Muhammad_Hamza_Mobile_Developer_Resume.pdf`

The resume section checks file availability and provides preview and download controls. The terminal commands `resume general` and `resume mobile` expose the matching preview and download links. No phone number is published.

## Terminal commands

The terminal accepts the predefined commands in `lib/terminal.ts`, including `help`, `about`, `skills`, `projects`, `projects haazir`, `experience`, `education`, `leadership`, `achievements`, `resume`, `contact`, `socials`, `github`, `linkedin`, `history`, `clear` and `home`. It does not execute shell commands or evaluate user input. Use Up/Down for command history and Tab for completion.

## Deployment

The site uses Next.js static export (`out/`), which can be deployed on Vercel or another static host. Import the repository in Vercel and use the default Next.js build settings; Vercel detects the framework and serves the generated routes. No backend is required. The canonical production URL is `https://hamza-linux-portfolio.vercel.app`; `NEXT_PUBLIC_SITE_URL` can override it at build time when the production domain changes.

The Vercel project should have **Web Analytics** and **Speed Insights** enabled in its dashboard for their scripts to collect production data. Both are available on Hobby within their included usage limits (Web Analytics: 50,000 events; Speed Insights: 10,000 data points for one project). The `vercel.json` file adds baseline security headers to static responses. `public/favicon.svg` and `public/og-image.png` provide the MH favicon and social sharing card.

For a local production preview:

```bash
pnpm build
npx serve out
```

## CI

GitHub Actions runs dependency installation, linting, strict type checking, unit tests and a production build for pushes to `main` and pull requests.
