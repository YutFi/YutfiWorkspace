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

## Open Project Files on Windows

Browsers block web pages from opening local or network folders (`file://` links are ignored from `http(s)` pages).
The simplest workaround is a tiny per-user link handler:

1. Run `windows-helper\install.ps1` once (right-click > Run with PowerShell, no admin needed).
2. Click **Open Project Files**. Folders open in File Explorer; files are highlighted, never executed.
3. If it is not installed or blocked, use **Copy path** and paste into the Explorer address bar.

Remove with `windows-helper\uninstall.ps1`.
