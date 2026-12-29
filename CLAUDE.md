# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm install          # node_modules is NOT checked in and may be absent — run this first
npm run dev          # Next dev server on :3000
npm run build        # production build (also the only full type-check — tsconfig is noEmit)
npm run start        # serve the production build
npm run lint         # eslint (flat config: eslint-config-next core-web-vitals + typescript)
npx tsc --noEmit     # type-check without building
```

There is no test framework, test script, or test file in this repo. Do not
invent one unless asked; verify changes with `npm run build` and `npm run lint`.

`AGENTS.md` points at `node_modules/next/dist/docs/` — that path only exists
after `npm install`. Next 16 + React 19 are in use, so check those docs before
reaching for an App Router API from memory (`cookies()` is async, middleware is
now `proxy.ts`, route `params` are Promises).

### Environment

`.env.local` is required for anything beyond static pages; `.env.example`
documents only the mail vars. The full set:

- `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` — contact form delivery
- `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` — blog reads + admin auth
- `SUPABASE_SERVICE_ROLE_KEY` — server-only; admin writes

## Architecture

A marketing site for DevSyndicate plus a Supabase-backed blog with a private
admin dashboard. Next.js App Router, Tailwind v4, no component library.

### Route groups define two separate shells

- `app/(site)/*` — the public site. `app/(site)/layout.tsx` adds header,
  footer, Organization/WebSite JSON-LD, skip link, and the film-grain overlay.
- `app/admin/*` — deliberately *outside* the group so none of that chrome
  leaks in. Its own layout is bare, scopes the `Caveat` font to the editor, and
  sets `robots: noindex`.
- `app/layout.tsx` is the shared root: fonts (`Instrument_Sans` + `Geist_Mono`,
  variable), `metadataBase`, title template, global metadata.

### Auth and the admin lock (`proxy.ts`)

`proxy.ts` is Next 16's renamed middleware. It refreshes the Supabase session on
every request and enforces three redirects: unauthenticated `/admin` → login,
authenticated login page → `/admin`, and — deliberately — **authenticated user
on any public page → `/admin`**. A signed-in admin cannot browse the public site;
sign out or use a private window to preview it. Admin responses get `no-store`.
Always gate on `getUser()` (revalidates with Supabase), never `getSession()`
(reads the cookie, spoofable).

There is no sign-up path anywhere. Accounts are created in the Supabase
dashboard only.

### Four Supabase clients — pick by context

| File | Key | Use for |
| --- | --- | --- |
| `lib/supabase/public.ts` | anon, cookieless | public reads with no request: `generateStaticParams`, sitemap, OG images |
| `lib/supabase/server.ts` | anon, cookie-bound (async) | Server Components / Server Actions as the signed-in user |
| `lib/supabase/client.ts` | anon, browser | admin Client Components (e.g. cover upload) |
| `lib/supabase/admin.ts` | **service role** | admin writes only; `import "server-only"` guards the bundle |

The service-role client bypasses RLS, so every server action calls
`requireAdmin()` (a `getUser()` check) *before* touching it — defence in depth
behind the proxy guard.

### Data layer

Supabase holds one `posts` table (snake_case columns, mapped to the camelCase
`Post` type by a local `rowToPost` in each module) and a `blog-covers` storage
bucket. Reads are split by audience: `lib/posts.ts` (published only, public
client) vs `lib/admin-posts.ts` (includes drafts, session client). RLS enforces
the split even if a query asks for more.

Writes live in `app/admin/posts/actions.ts`: slugify, derive `readingMinutes`
(~200 wpm), set `published_at` on first publish, delete the previous cover from
storage **after** a successful save, then `revalidateBlog()` — which revalidates
`/blog`, `/blog/[slug]`, `/sitemap.xml` and fires an IndexNow ping. Blog routes
use `revalidate = 60` with `dynamicParams`.

`lib/indexnow.ts` is best-effort by design: it never throws, and no-ops unless
`site.url` is a real https production host. Ownership is proven by the key file
in `public/<key>.txt` — keep the key constant and that file in sync.

### Content and SEO are centralised

`lib/content.ts` (~700 lines) is the single source of truth for site copy, brand
facts, nav, and the SEO keyword/alternate-name sets. Its header documents hard
content rules: everything is grounded in `docs/website-content-part1.md` and
`docs/website-prd-part1.md`; client names, testimonials, metrics, timelines and
prices are deliberately absent and must not be invented.
The one exception is `studentProjects` (the `/student-projects` page): its
starting prices, domains and terms come from the student brochure and must be
kept in step with it. Copy is en-GB and uses
curly apostrophes (’). Visible text and metadata use no em dashes: sentences
use ordinary punctuation, and page titles and schema names use a bar
("Careers | DevSyndicate"). Code comments are exempt.

`lib/seo.ts` builds all metadata and JSON-LD from `site` + `seo` in content.ts,
so the canonical domain exists in exactly one place. Use `pageMetadata()` for
every new page (it sets a self-canonical plus matching OG/Twitter) and the
`*Schema()` builders with `<JsonLd>`. Respect the limits the commit history
fights over: titles ≤ ~60–70 chars, descriptions 25–160 chars, and sitemap URLs
slash-less so they match Next's canonicals.

`app/sitemap.ts` builds its page entries from the nav in content.ts, plus a
hardcoded list of non-nav pages (`/privacy`, `/terms`) and the published
posts.
A new page that isn't in the nav has to be added to that list by hand. The
legal pages keep their copy inline in their `page.tsx`, not in content.ts.

`next.config.ts` carries the security headers, the Supabase image
`remotePatterns` (hostname hardcoded), and the permanent `/insights/*` →
`/blog/*` redirects — the old URLs are in Search Console, so don't remove them.

### Styling

Tailwind v4, configured entirely in `app/globals.css` (~3400 lines) — there is
no `tailwind.config`. The file is layered and must be edited in the right place:

1. **Five source colours** at the top of `:root` are the *only* literal hex
   values in the stylesheet (plus `--destructive`, the one hue, for a11y).
2. A **brand ramp** derived from them via `color-mix`.
3. **Semantic tokens** following the shadcn contract
   (`background`/`foreground`/`primary`/`muted`/`border`/`ring`…), exposed to
   Tailwind through `@theme inline`.

Components reference semantic tokens only — never hardcode a colour. The design
language is a single dark theme: flat near-black canvas, elevation by getting
lighter, depth from the `@utility` helpers defined in the same file
(`surface-card`, `bloom-*`, `section-glow`, `spotlight`, `sheen`,
`container-page`, `section-y`, `display`, `prose-blog`, `prose-editor`…). Prefer
composing those over writing new bespoke CSS.

Shared primitives are hand-rolled in `components/ui/` — `Button`
(`buttonVariants()` plus a `Button` that renders `<a>` or `<button>`), `Section`
(rhythm + container, transparent, with an optional full-bleed `field` sibling),
`Reveal`, `Chip`, `Bloom`, `Select`, `Magnetic`. Reuse these; `cn()` from
`lib/utils.ts` merges classes.

Server Components are the default — only ~15 files carry `"use client"`.
Animation is `motion` (the Framer Motion successor), confined to those client
components.

### Blog authoring pipeline

Post bodies are stored as **Markdown** and rendered with `react-markdown` +
`remark-gfm` + `rehype-slug` into `.prose-blog`. The admin editor
(`components/admin/rich-editor.tsx`) is Tiptap WYSIWYG over a hidden Markdown
field, bridged by the deliberately small `components/admin/markdown.ts`
(`mdToHtml` seeds the document, `htmlToMarkdown` serialises on every change). It
supports exactly the subset the toolbar exposes — if you add a toolbar control,
extend both directions of that bridge or the round-trip will drift. Article TOCs
come from `extractToc` in the post page, whose slugifier must stay in step with
`rehype-slug`.

## Commits & Pull Requests

- **Never add AI attribution.** Do not append `Co-Authored-By: Claude`,
  "Generated with Claude Code", or any similar trailer/line to commit messages
  or PR descriptions. Commits are authored by the repository's git user, full
  stop.
- Write commit messages that explain the *why*, not just the *what*. Follow the
  Conventional Commits prefix already used in this repo's history
  (`fix(...)`, `feat(...)`, `copy:`, etc.).
- Commit or push only when explicitly asked. If asked to commit while on the
  default branch, create a feature branch first rather than committing to it
  directly.
- Never use `--no-verify`, `--no-gpg-sign`, or otherwise skip hooks/signing
  unless the user explicitly asks. If a hook fails, fix the underlying cause.
