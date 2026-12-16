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

Browsers block web pages from opening local or network files (`file://` and `\\server\share` links), so each card has two buttons:

- **Open file** (Excel, PowerPoint or Word files only) uses the Office link (`ms-excel:ofe|u|file:///...`). Chrome and Edge ask once to open Office; the file opens from the share. This needs Office installed on the PC.
- **Copy path** always works. It copies the full path to the clipboard; paste it into the Windows File Explorer address bar.

Paths come from `data/paths.local.json` at build time, so after you change it, rebuild and redeploy the site.

## Hero background photos (optional)

`components/HeroSlideshow.tsx` shows aircraft photos behind the hero title: a slow cross-fade with a gentle zoom,
auto-advancing and looping, under a dark navy overlay so the text stays readable. List photos in
`data/hero-images.json` (see `data/hero-images.example.json`) with the files in `public/media/hero/`.
Only use photos you have the rights to, and fill in `credit`, `license` and `sourceUrl`: the credit is shown on
the hero. With no photos the animated gradient hero is shown. With reduced motion the first photo stays still.
Keep each photo around 300 KB (1920 px wide, JPEG or WebP).

### Photo credits

The six hero photos are aircraft images supplied by the site owner: Boeing 787 variants and a 787 formation
(images from Boeing), the Airbus A380 (images from Airbus) and a Boeing 787 in Malaysia Airlines livery.
They are copyrighted by their owners and are **not openly licensed**: they are shown with credit on the hero
and should be replaced with images you hold the rights to if the site is used beyond a personal portfolio.
