export default function About() {
  return (
    <section id="about" className="py-20">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="text-3xl font-semibold tracking-tight text-navy-900">About</h2>
        <div className="mt-2 h-1 w-12 rounded bg-sky-accent" />
        <div className="mt-8 grid gap-10 lg:grid-cols-2">
          <p className="leading-relaxed text-ink/80">
            YutfiWorkspace is my personal index of project work: what each project does and where its
            files are kept, so I can get back to any of them in one click.
          </p>
          <div className="rounded-xl bg-sky-soft p-6 text-sm leading-relaxed text-ink/80">
            <h3 className="font-semibold text-navy-900">How &quot;Open Project Files&quot; works</h3>
            <p className="mt-2">
              Normal browsers block web pages from opening local or network folders. To make the button work
              on Windows, run <code className="rounded bg-white px-1">windows-helper\install.ps1</code> once
              (no admin rights needed). It registers a small link handler that opens the folder in File Explorer.
              For files, Explorer highlights the file instead of running it.
            </p>
            <p className="mt-2">
              Without the helper, use <strong>Copy path</strong> and paste it into the File Explorer address bar.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
