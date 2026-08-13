# UDO Portfolio — Version 1

A real, installed, build-verified Next.js 15 project, ready for deployment. `npm run build` completes clean — 17 routes, all statically generated.

## Running it

```bash
npm install
npm run dev
```

Open http://localhost:3000. For a true pre-launch check, `npm run build && npm run start` is worth running too — it's the closest thing to production available locally.

**One environment variable, for the contact form to actually send mail:**

```
RESEND_API_KEY=re_your_key_here
```

in a `.env.local` file (copy `.env.local.example`). A free [Resend](https://resend.com) account provides one.

## Adding and editing content

**See `CONTENT-GUIDE.md`.** That's the practical day-to-day reference — adding projects, images, video, articles, links — written for ongoing maintenance, not for a one-time read.

## What changed in this deployment sprint

1. **A real, sitewide spacing bug, found and fixed.** `tailwind.config.ts` had accidentally redefined Tailwind's own default spacing scale — a well-known gotcha where `theme.extend.spacing` with numeric keys silently *replaces* the matching default rather than adding to it. `py-32`, meant to render at 128px, was rendering at 32px; `p-8`, meant to render at 32px, was rendering at 8px — roughly a quarter of the intended size, everywhere those class names were used across the whole site, not just the homepage. This is almost certainly the real reason the site felt compressed. Fixed at the root (removed the colliding keys), then increased specific homepage section spacing further on top of the fix.
2. **Homepage CTAs reduced to one path.** "Start a Conversation" and the footer's "Get in Touch" are both gone — Contact in the nav is now the homepage's only contact route.
3. **"View All Projects →"** added beneath the homepage's two selected projects, linking to the full archive.
4. **Real image and video support, built from scratch.** Every image on the site — hero, project cards, galleries, documentation — was a CSS gradient placeholder before this sprint. Now: drop a file at the path referenced in a project's frontmatter, and it renders as a real, optimised `next/image` automatically; no file there yet, and the site falls back to the same tinted-placeholder treatment as before. This was verified end-to-end with a temporary test image (created, confirmed the pipeline switched from gradient to real image, then removed before packaging — nothing fake ships in this zip).
5. **Homepage background video**, architecturally complete: set `heroVideo` on the featured project's frontmatter and drop the file in, and it autoplays, loops, muted, with a blur + dark overlay for legibility. No real video exists yet, so it currently falls back to the hero image treatment (also new this sprint) or the gradient — exactly the "keep the architecture ready, use a placeholder for V1" instruction.
6. **"Further Reading"** is the heading now used for articles, press, exhibition links, and downloads — one unified `externalLinks` list in frontmatter, rendered near the bottom of each project page, not competing with the story for attention.

## A security trade-off, disclosed rather than silently decided

`npm audit` currently shows unresolved advisories in `sharp` (image processing) and `postcss`, both bundled as internal dependencies of Next.js itself. The only available fix is jumping to Next.js 16 — a major version, four days before your deadline, with no time to properly test for breaking changes across the App Router, image handling, or the Server Actions used by the contact form.

Given the actual exposure — this is a static site processing only your own uploaded images, not user-submitted content — I judged the risk of a late, untested major-version jump to be higher than the risk of the advisories themselves, and left it as-is for V1. Worth revisiting as the first thing in your next iteration after launch, once there's room to test properly. I didn't want to make that call silently either way.

## What's still a placeholder, on purpose

- **Photography and video.** The single biggest gap between this and a finished site. The engine is fully ready — see CONTENT-GUIDE.md.
- **Three of six priority categories have content** (Fear & Faith II, Infinite Realms, Resonance). Music, Experimental Media, Creative Technology Prototypes, and TCMO Collaborations are real, structured categories with nothing in them yet.

## Worth checking specifically in your own QA pass

I still don't have browser access in this environment — everything above is verified through build output, rendered HTML, and a real (then removed) test image, not through actually looking at it render. Specifically worth your eyes:

- The new homepage spacing — does the fixed scale feel right, or does it need a further nudge in either direction now that it's rendering at its *actual* intended size for the first time
- The nav at phone width (a real overflow bug was fixed here previously; unverified visually since)
- Whether the placeholder gradients read as intentional "coming soon" moments or as unfinished — a craft judgement call, not an engineering one
