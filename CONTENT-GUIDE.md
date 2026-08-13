# Content Guide

How to add and edit content on this site without touching any code. Keep this file open in VS Code while you work.

---

## Where everything lives

| What | Where |
|---|---|
| A project's text, credits, and links | `content/projects/<slug>.mdx` — one file per project |
| A project's photos | `public/images/projects/<slug>/` |
| A project's videos | `public/videos/projects/<slug>/` |
| Which project is the homepage hero | `site.config.ts` → `featuredProjectSlug` |
| Your email, socials, and the credibility line | `site.config.ts` |
| Your CV | `public/cv.pdf` — replace the file directly |

`<slug>` is the project's filename without `.mdx` — e.g. the project in `fear-and-faith-ii.mdx` keeps all its images in `public/images/projects/fear-and-faith-ii/`.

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
   medium: "Installation"
   technologies: ["Unreal Engine"] # optional
   accentColor: "#5F4A6E"         # a colour pulled from the project's own imagery
   summary: "One sentence for cards and search previews."
   heroImage: "/images/projects/experimental-media/hero.jpg"
   ---
   ```

   Everything below the second `---` is the project's story, written as plain paragraphs.

3. **Drop in a hero image.** Put a file at the exact path you wrote in `heroImage` above — e.g. `public/images/projects/experimental-media/hero.jpg`. It'll appear automatically on the homepage (if featured), the Projects archive, and the project's own page. **No image yet?** Leave the frontmatter line as-is anyway — the site shows an elegant tinted placeholder instead of a broken image until the file exists.

4. **Rebuild.** Run `npm run build` (or just `npm run dev` while you're working locally). New `.mdx` files are picked up automatically — there's no separate "publish" or "register" step.

That's the whole process. The project now appears everywhere it should, ranked by its `priority` number.

---

## Editing an existing project

Open its `.mdx` file, change the frontmatter or the text, save, rebuild. Nothing else to touch.

---

## Adding photos, sketches, or process documentation

Inside a project's `.mdx` file, add a `documentation` list to the frontmatter:

```yaml
documentation:
  - type: photo
    src: "/images/projects/experimental-media/process-1.jpg"
    caption: "Early prototype"
  - type: sketch
    src: "/images/projects/experimental-media/sketch-1.jpg"
  - type: document
    src: "/documents/experimental-media/proposal.pdf"
    caption: "Original proposal (PDF)"
```

`type` can be `photo`, `sketch`, `drawing`, `video`, `audio`, `document`, or `publication`. Photos/sketches/drawings show as a small gallery under a "Documentation" heading; the rest show as a simple linked list. Same rule as everywhere: drop the file at the path you wrote, and it renders — no file yet, no problem, it just won't show up until it exists (for photos/sketches/drawings, a placeholder holds the spot).

---

## Adding a gallery inside the project's story

For a bigger set of images mixed into the writing itself (not just at the bottom), use `<Gallery>` directly in the body text:

```
Some paragraph about the process.

<Gallery images={[
  { src: "/images/projects/experimental-media/shot-1.jpg", caption: "Opening night" },
  { src: "/images/projects/experimental-media/shot-2.jpg", caption: "Detail" }
]} />

More paragraphs after it.
```

You don't need to set a colour per image — it automatically uses the project's own `accentColor` for any placeholder unless you specify one.

---

## Articles, press, exhibition links, downloads

All of these go in one place: the `externalLinks` list in a project's frontmatter. They render together near the bottom of the project page under **Further Reading**.

```yaml
externalLinks:
  - label: "The Guardian Nigeria — Feature"
    url: "https://guardian.ng/..."
  - label: "Exhibition Page"
    url: "https://venue.com/..."
  - label: "Download Programme (PDF)"
    url: "/documents/experimental-media/programme.pdf"
```

A press write-up, a downloadable PDF, and a link to the venue's own page are all handled the same simple way — just a label and a URL.

---

## Changing the homepage's featured project

Open `site.config.ts`. Change this one line:

```ts
featuredProjectSlug: "fear-and-faith-ii",
```

to any other project's slug. The homepage hero, its wall label, and (if set) its background video all update automatically. Nothing else needs editing.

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

**Performance guidance for the video file itself**, since this plays automatically on every visit:
- Keep it short and loopable — 10–20 seconds is usually enough
- Export as `.mp4` (H.264), no audio track needed (it plays muted anyway)
- Aim for under ~8MB — 1080p, moderately compressed, is almost always enough for a background element that's also blurred slightly
- If you have `ffmpeg` available, a reasonable compression pass looks like:
  ```
  ffmpeg -i original.mp4 -vf scale=1920:-2 -c:v libx264 -crf 28 -preset slow -an hero.mp4
  ```

The video automatically gets a dark, legibility-preserving overlay and a subtle blur applied on top — you don't need to pre-edit the footage for that.

---

## Updating your CV

Replace `public/cv.pdf` with a new export. The "Download CV" link on the About page always points to that exact file path, so there's nothing else to update.

---

## Your email, socials, and the credibility line

All in `site.config.ts`:

```ts
contactEmail: "davidogbuehi00@gmail.com",
socials: [
  { label: "Instagram", url: "https://instagram.com/udo8o" },
],
credibilityLine: "Southbank Centre · Meltdown Festival · ...",
```

Add, remove, or edit entries directly.

---

## What you should never need to touch

Everything under `app/`, `components/`, and `lib/` is the site's engine — layout, styling, the logic that turns your `.mdx` files into pages. If a normal content update (a new project, new photos, a schedule change) seems to require editing a `.tsx` or `.ts` file, something's off — that's a sign to ask for help rather than guess.

---

## Quick reference: the full frontmatter field list

| Field | Required? | What it does |
|---|---|---|
| `title` | Yes | Project title, shown everywhere |
| `priority` | Yes | Sort order — lower shows first |
| `status` | Yes | `completed` / `in-progress` / `research` / `experiment` / `sketch` — doesn't affect how it's displayed, just honest record-keeping |
| `role` | Yes | Your role on the project |
| `isCollaborative` | Yes | `true` or `false` |
| `collaborators` | No | List of names/organisations |
| `year` | Yes | Supports ranges like `"2024–2025"` |
| `location` | No | Where it happened |
| `medium` | Yes | e.g. "Immersive installation" |
| `technologies` | No | List of tools/technologies used |
| `accentColor` | Yes | A hex colour pulled from the project's own imagery |
| `summary` | Yes | One sentence, used for cards and search previews |
| `heroImage` | Yes | Path to the hero photo — fine to set before the file exists |
| `heroVideo` | No | Path to a background video — only matters if this project is featured |
| `documentation` | No | List of process photos/sketches/documents — see above |
| `externalLinks` | No | List of press/exhibition/download links — see above |
