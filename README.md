# normanmaurer.me

Source of [normanmaurer.me](https://normanmaurer.me). It's a small static site built with [Astro](https://astro.build) and deployed to GitHub Pages.

## Quick start

```bash
npm install
npm run dev        # http://localhost:4321 with live reload
npm run build      # static output in dist/
npm run preview    # serve dist/ locally
```

## Designs

The site ships with two designs that share all content. Pick one in `src/site.config.ts`:

```ts
export const design: 'classic' | 'rfc' = 'classic';
```

- **`rfc`**: a "protocol specification" look. Engineering paper by day and blueprint by night, an RFC-style document header, and your accounts drawn as a packet-header diagram (§1). RFC-specific text (the RFC number, headline and photo caption) lives in the `rfc` block of the same file, and each link's `bits` sets its field width.
- **`classic`**: a dark, card-based start page with the animated network background.

Design-specific code lives in `src/designs/<name>/` (home page, header and footer). Shared pages (posts, Writing, Talks, Projects, 404) are restyled through `src/styles/rfc.css`.

## Where things live

| What you want to change                          | File                                   |
| ------------------------------------------------ | -------------------------------------- |
| Bio, headline, accounts/links, book, navigation  | `src/site.config.ts`                   |
| Talks & presentations                            | `src/data/talks.ts`                    |
| Open source projects                             | `src/data/projects.ts`                 |
| Blog posts (Markdown)                            | `src/content/blog/*.md`                |
| Images for posts                                 | `public/blog/images/`                  |
| Old slide decks (served as-is)                   | `public/presentations/`                |
| Profile photo                                    | `public/images/norman.jpg`             |
| Colours, fonts, spacing                          | `src/styles/global.css` (classic), `src/styles/rfc.css` (rfc) |

### Write a new post

```bash
npm run new-post "Why io_uring changes everything"
```

This creates `src/content/blog/YYYY-MM-DD-Why-io_uring-changes-everything.md` with `draft: true`. Drafts only show up in `npm run dev`. Remove that line to publish. The post will be at `/blog/YYYY/MM/DD/<file-name-without-date>/`, the same URL scheme as the old Awestruct site, so existing links keep working.

Front matter:

```yaml
---
title: "My post"
date: 2026-12-16
description: "Shown in lists, the feed and social previews."
updated: 2026-12-20   # optional
tags: [netty, jvm]    # optional
draft: true           # optional
---
```

Fenced code blocks (` ```java `, ` ```c `, …) are syntax-highlighted with light and dark themes.

### Add an account

Add an entry to `links` in `src/site.config.ts`. There are commented-out Bluesky and Mastodon examples. `featured: true` puts the link in the hero and on a large card. `key: 'b'` adds a single-key shortcut on the start page.

### Profile photo

```bash
npm run photo            # downloads your current GitHub avatar → public/images/norman.jpg
npm run photo -- --force # replace an existing photo
```

Or drop any square image (≥ 600px) at `public/images/norman.jpg`. If no photo is committed, the deploy workflow fetches the GitHub avatar at build time. If that fails too, a monogram is shown.

## Features

- **Start page.** Accounts are front and centre. Press <kbd>G</kbd> / <kbd>L</kbd> / <kbd>X</kbd> / <kbd>S</kbd> / <kbd>N</kbd> to jump straight to one.
- **Command palette.** <kbd>⌘K</kbd> / <kbd>Ctrl K</kbd> / <kbd>/</kbd> searches pages, accounts, posts and talks.
- **Light & dark.** Follows the system and can be toggled. The choice is remembered.
- **Old URLs keep working.** `/blog/YYYY/MM/DD/…`, `/presentations/…`, `/projects/`, `/blog.atom`, `/feed.atom`, and `/aboutme` now redirects to `/`.
- Atom feed with full content, sitemap, Open Graph tags, and reduced-motion support.

## Deployment

`.github/workflows/deploy.yml` builds and deploys on every push to `master`.

One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**. The custom domain (`normanmaurer.me`) stays configured there, and `public/CNAME` is kept for reference. The old `gh-pages` branch is no longer used once you switch.
