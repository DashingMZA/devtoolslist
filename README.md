# DevToolsList

A directory of ready-to-use bot prompts for Grok Bot, Rakazo, and every AI
agent you already use. Copy a prompt, paste it into your agent, and it sets
itself up as a scheduled bot — email triage, daily briefings, SEO fixes,
churn warnings, and more.

This is a redesign of
[botdirectory.ai](https://github.com/DashingMZA/botdirectory.ai) in the
layout style of [devresourc.es](https://devresourc.es): left sidebar with
categories, top bar with search, hero with subscribe box and category pills,
featured cards, and a latest grid. The catalog data — the 929 bot listings,
prompts and contributor credits — comes from botdirectory.ai and is
republished here under its open-source license.

## Add your bot in 2 minutes

A bot is one markdown file in [`bots/`](bots/):

```markdown
---
name: SEO Improver
category: Marketing
added_at: "2026-08-18T12:00:00.000Z"
contributor: rakazo
integrations: [GitHub, DataForSEO, Search Console]
integration_urls: { DataForSEO: https://dataforseo.com }
# optional: grok_share_url: https://x.ai/bot/<nanoid-id>  (official Add to Grok Bot link)
---

You improve my SEO on a schedule. Walk me through connecting GitHub, DataForSEO and
Google Search Console, then every 2 weeks: find pages losing impressions or sitting
on page two, rewrite titles and metadata, fix internal links, and open a PR I review
before merge.
```

1. Fork this repo and add `bots/<slug>.md` (slug = name, lowercased,
   non-alphanumerics → `-`).
2. Open a pull request. CI validates the file; once merged it's live.

Prefer second-person prompts that lead with **You…**. When you have an official
Grok Bot share link on x.ai, set `grok_share_url` — we surface **Add to Grok Bot**
and never rehost packed configs. If you only have the public share-page blurb (not
the private system prompt), put it in frontmatter `description` and leave the body
empty — we label that **Description**, not **The prompt**.

Full contract, category list, and quality bar: [CONTRIBUTING.md](CONTRIBUTING.md).

## Pages

Built with [Astro](https://astro.build) (static output, no server):

| Route | What it is |
| --- | --- |
| `/` | Home — hero, subscribe box, category pills, Featured, Latest |
| `/bots/` (+ `/bots/2/` …) | All bots, 30 per page, newest first |
| `/bots/<slug>/` | Bot detail — prompt, copy button, Add to Grok Bot, related bots |
| `/categories/` | The 6 categories with counts |
| `/categories/<slug>/` | Every bot in a category |
| `/integrations/` | 447 integration pages (448 frontmatter spellings) with counts |
| `/integrations/<slug>/` | Every bot using one integration |
| `/search/?q=…` | Client-side search over the static index |
| `/bookmarks/` | Bookmarks saved in the browser (localStorage, no account) |
| `/submit/` | How to add a bot |
| `/about/`, `/privacy/`, `/contact/`, `/developers/` | Info pages |
| `/bots-index.json` | Machine-readable index of every listing |
| `/rss.xml`, `/sitemap.xml`, `/robots.txt` | Feeds and crawl files |

## Local dev

```sh
pnpm install
pnpm validate   # checks every file in bots/ against the contract
pnpm dev        # http://localhost:4321
pnpm build      # static output in dist/
```

## Notes for the operator

- **No backend.** There is no newsletter service, no sign-in, and no copy
  counter on this redesign. The subscribe box says so when used; Sign in is a
  placeholder; bookmarks and the theme choice live in the browser only.
- **Site URL.** `src/config.ts` sets `SITE_URL` to `https://devtoolslist.bond`
  as a placeholder — change it to the real live domain before the first
  deploy, or the sitemap/canonical URLs will point at the placeholder.
- **Deploy.** This repo is a static Astro site: `pnpm build`, then serve
  `dist/` from any static host (Vercel, Cloudflare Pages, Netlify, GitHub
  Pages). No worker, no environment variables.
- **Upstream data.** New listings added to
  [botdirectory.ai](https://github.com/DashingMZA/botdirectory.ai) do not sync
  here automatically — copy the new `bots/*.md` files over and rebuild.
