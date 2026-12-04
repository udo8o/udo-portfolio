# Content Guide

How to add and edit content on this site without touching any code. Keep this file open in VS Code while you work.

---

## Where everything lives

| What | Where |
|---|---|
| A project's text, credits, and links | `content/projects/<slug>.mdx` — one file per project |
| A project's photo gallery | `public/images/projects/<slug>/` — **just drop files in, no code or frontmatter needed** |
| The project's hero image | `public/images/projects/<slug>/hero.jpg` (or .png) — the one filename that's reserved |
| A project's videos | `public/videos/projects/<slug>/` |
| Which project is the homepage hero | `site.config.ts` → `featuredProjectSlug` |
| Your email, socials, press links, credibility line | `site.config.ts` |
| Your CV | `public/cv.pdf` — replace the file directly |

`<slug>` is the project's filename without `.mdx` — e.g. the project in `fear-and-faith-ii.mdx` keeps all its images in `public/images/projects/fear-and-faith-ii/`.

---

## Adding photos to a project's gallery (the easy way)

This is the main way images get onto a project page. **Drop image files into `public/images/projects/<slug>/`, rebuild, done.** No frontmatter, no list to maintain.

Rules:
- Every image in that folder shows up in the gallery except `hero.*`, `hero-*`, and `thumbnail*` files. Those names are reserved for hero and pre-generated card/banner image variants.
- Images appear in **natural filename order** — numbered names such as `photo1.jpg`, `photo2.jpg`, and `photo10.jpg` stay in numeric order. Prefixes like `01-`, `02-`, `03-` also work.
- The layout automatically mixes full-width and two-up rows depending on how many images there are — you don't choose the layout, it adapts.
- No images yet? The gallery section just doesn't appear. No broken images, no empty boxes.

If you want an image to appear **inline inside the story text** at a specific point (rather than in the automatic gallery below it), use the `<Gallery>` tag directly in the MDX body instead — see "Advanced" below. Keep those images in a subfolder (not the top-level project folder) so they don't also get picked up by the automatic gallery and shown twice.

---

## Adding a new project

1. **Create the file.** Copy an existing file in `content/projects/` (e.g. `resonance.mdx`) and rename it to your new project's slug, like `experimental-media.mdx`. The slug becomes the URL: `/projects/experimental-media`.

2. **Fill in the frontmatter** (the `---` block at the top):

   ```yaml
   ---
   title: "Your Project Title"
   priority: 4                    # lower number = shown earlier everywhere
   status: "completed"            # completed | in-progress | research | experiment | sketch
   role: "Artist"                 # your role — Artist, Facilitator, Producer, etc.
   isCollaborative: false         # true if made with others
   collaborators: ["Name"]        # optional — omit the line entirely if solo
   year: "2026"
   location: "London"             # optional
   medium: "Installation"         # this is the "project type" shown on cards
   technologies: ["Unreal Engine"] # optional — detail page only, never shown on cards
   accentColor: "#5F4A6E"         # a colour pulled from the project's own imagery
   summary: "One sentence for cards and search previews."
   heroImage: "/images/projects/experimental-media/hero.jpg"
   ---
   ```

   Everything below the second `---` is the project's story, written as plain paragraphs.

3. **Drop in a hero image and gallery photos.** Put a file at the exact path you wrote in `heroImage` — e.g. `public/images/projects/experimental-media/hero.jpg`. Then drop any other photos into that same folder for the automatic gallery. No image yet? Leave the frontmatter as-is — the site shows a tinted placeholder until the file exists.

4. **Rebuild.** Run `npm run build` (or `npm run dev` while working locally). New `.mdx` files are picked up automatically.

That's the whole process. The project now appears everywhere it should, ranked by its `priority` number.

**Note on cards vs. the project page:** the homepage panels and the Projects index only ever show the thumbnail, title, type (medium), location, and year — nothing else, by design. Role, collaborators, technologies, and the full story only appear once someone clicks through to the project's own page.

---

## Editing an existing project

Open its `.mdx` file, change the frontmatter or the text, save, rebuild. Nothing else to touch.

---

## Advanced: inline images and process documentation

For a bigger process archive (sketches, research notes, PDFs, audio/video files) that should sit in its own "Documentation" section rather than the main gallery, add a `documentation` list to the frontmatter:

```yaml
documentation:
  - type: photo
    src: "/images/projects/experimental-media/process/sketch-1.jpg"
    caption: "Early prototype"
  - type: document
    src: "/documents/experimental-media/proposal.pdf"
    caption: "Original proposal (PDF)"
```

`type` can be `photo`, `sketch`, `drawing`, `video`, `audio`, `document`, or `publication`. Keep these images in a subfolder (like `process/` above), not the top-level project folder, so they don't also appear in the automatic gallery.

For a single image placed inline inside the story text at a specific point, use `<Gallery>` directly in the MDX body:

```
Some paragraph about the process.

<Gallery images={[
  { src: "/images/projects/experimental-media/story/detail-1.jpg", caption: "Detail" }
]} />

More paragraphs after it.
```

Same rule applies — put these in a subfolder so they're not duplicated by the automatic gallery.

---

## Articles, press, exhibition links, downloads (per-project)

Project-specific external links go in that project's frontmatter, under `externalLinks`. They render together near the bottom of the project page under **Further Reading**, or under a custom `externalLinksHeading` when provided.

```yaml
externalLinks:
  - label: "Exhibition Page"
    url: "https://venue.com/..."
  - label: "Download Programme (PDF)"
    url: "/documents/experimental-media/programme.pdf"
```

---

## Press (site-wide, shown on About)

General press about you as an artist — not tied to one project — goes in `site.config.ts` under `press`:

```ts
press: [
  { label: "The Guardian Nigeria", url: "https://guardian.ng" },
],
```

This renders under the "Press" heading on the About page. Add, edit, or remove entries directly.

---

## Changing the homepage's featured project

Open `site.config.ts`. Change this one line:

```ts
featuredProjectSlug: "fear-and-faith-ii",
```

to any other project's slug. The homepage hero, its wall label, and (if set) its background video all update automatically.

---

## The homepage's background video

Optional, and only relevant for whichever project is currently featured.

1. Add a `heroVideo` line to that project's frontmatter:
   ```yaml
   heroVideo: "/videos/projects/fear-and-faith-ii/hero.mp4"
   ```
2. Drop the actual video file at that path.
3. Rebuild.

**Until you do this, the homepage shows the hero image instead (or the placeholder, if there's no image either) — nothing is broken by leaving `heroVideo` unset.**

**Performance guidance for the video file**, since this autoplays on every visit:
- Keep it short and loopable — 10–20 seconds is usually enough
- Export as `.mp4` (H.264), no audio track needed (it plays muted anyway)
- Aim for under ~8MB — the video already gets a blur/darken treatment automatically, so it doesn't need to be pristine quality
- If you have `ffmpeg` available:
  ```
  ffmpeg -i original.mp4 -vf scale=1920:-2 -c:v libx264 -crf 28 -preset slow -an hero.mp4
  ```

---

## Social icons

`site.config.ts` → `socials` controls which icons show on the Contact page:

```ts
socials: [
  { label: "Instagram", url: "https://instagram.com/udo8o" },
  { label: "LinkedIn", url: "https://linkedin.com/in/david-ogbuehi" },
  { label: "YouTube", url: "https://youtube.com/@udo8o" },
],
```

Editing a URL or removing an entry needs no code changes. **Adding a genuinely new platform** (say, TikTok) does need one small code change — a matching icon has to be added to `components/social-icons.tsx`'s `ICONS` map — since each label needs an icon component behind it. Worth asking for help with that one specific case; everything else here is self-service.

---

## Updating your CV

Replace `public/cv.pdf` with a new export. The "Download CV" link on the About page always points to that exact file path.

---

## Your email and the credibility line

Also in `site.config.ts`:

```ts
contactEmail: "davidogbuehi00@gmail.com",
credibilityLine: "Southbank Centre · Meltdown Festival · ...",
```

---

## What you should never need to touch

Everything under `app/`, `components/`, and `lib/` is the site's engine. If a normal content update (a new project, new photos, a press link) seems to require editing a `.tsx` or `.ts` file, something's off — that's a sign to ask for help rather than guess. The one documented exception is adding a brand-new social platform icon, above.

---

## Quick reference: the full frontmatter field list

| Field | Required? | Shown on cards? | What it does |
|---|---|---|---|
| `title` | Yes | Yes | Project title |
| `priority` | Yes | — | Sort order — lower shows first |
| `status` | Yes | No | Record-keeping only, doesn't change how it displays |
| `role` | Yes | No | Detail page only |
| `isCollaborative` | Yes | No | Detail page only |
| `collaborators` | No | No | Detail page only |
| `year` | Yes | **Yes** | |
| `location` | No | **Yes** | |
| `medium` | Yes | **Yes** | Shown as the project's "type" |
| `technologies` | No | No | Detail page only |
| `accentColor` | Yes | — | Placeholder tint until a real image exists |
| `summary` | Yes | No | Cards and search previews only |
| `heroImage` | Yes | Yes (as thumbnail) | |
| `heroVideo` | No | — | Only used if this project is featured on Home |
| `documentation` | No | No | Detail page, "Documentation" section |
| `externalLinks` | No | No | Detail page, "Further Reading" section |
| `externalLinksHeading` | No | No | Optional custom heading for external links |
