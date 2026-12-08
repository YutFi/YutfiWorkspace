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
            <h3 className="font-semibold text-navy-900">How to open a project&apos;s files</h3>
            <p className="mt-2">
              Browsers block web pages from opening local or network folders. Click <strong>Copy path</strong> on a
              project card, then paste it into the File Explorer address bar (or press Win + R and paste).
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
