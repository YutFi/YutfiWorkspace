# YutfiWorkspace

A simple portfolio of my projects, with a button that opens each project's files.
Next.js + TypeScript + Tailwind CSS + Lucide icons. Static site, no database, no login, no paid services.

**Live site:** https://yutfi.github.io/YutfiWorkspace/ (deployed automatically from `main` by GitHub Pages)

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out
```

Every push to `main` redeploys via `.github/workflows/pages.yml`. The real folder paths are in `data/paths.local.json` and are published with the site.

## Edit projects

Edit `lib/projects.ts` (title, description, tech, status, path). Root folders are in `lib/config.ts`.

## Folder paths

Real paths live in `data/paths.local.json` (see `data/paths.local.example.json` for the shape) and override the placeholders in `lib/projects.ts`.
Set `roots.network` to a UNC path (`\\SERVER\SHARE`) or a mapped drive such as `S:`.

## Opening project files

Browsers block web pages from opening local or network folders, so each card has a **Copy path** button.
It copies the folder path to the clipboard; paste it into the Windows File Explorer address bar.

## Hero background video (optional)

`components/HeroVideo.tsx` plays a muted, looping, auto-playing clip behind the hero title, under a dark navy
overlay so the text stays readable. List clips in `data/hero-videos.json` (see `data/hero-videos.example.json`),
with the video files in `public/media/hero/`. Only use footage you have the rights to, and fill in `credit`,
`license` and `sourceUrl`: the credit is shown on the hero. With no clips, reduced motion or Save-Data,
the animated gradient hero is shown instead. Keep each clip short and compressed (about 3 MB or less).
