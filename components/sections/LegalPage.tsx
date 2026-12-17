import type { ReactNode } from "react"

type LegalSection = {
  number: string
  title: string
  content: ReactNode
}

type LegalPageProps = {
  eyebrow: string
  title: string
  effectiveDate: string
  lastUpdated: string
  introduction: string
  sections: LegalSection[]
  acknowledgement: string
}

export function LegalPage({
  eyebrow,
  title,
  effectiveDate,
  lastUpdated,
  introduction,
  sections,
  acknowledgement,
}: LegalPageProps) {
  return (
    <main className="min-h-screen bg-swiss-bg text-swiss-black pt-36 pb-24 font-sans">
      <header className="max-w-[1400px] mx-auto px-6 md:px-10 mb-20">
        <span className="text-[10px] md:text-xs tracking-[0.5em] uppercase text-swiss-blue font-bold mb-6 block">
          {eyebrow}
        </span>
        <h1 className="text-5xl md:text-7xl lg:text-8xl leading-[0.88] mb-8">
          {title}
        </h1>
        <div className="flex flex-wrap gap-x-8 gap-y-2 border-y border-swiss-black/10 py-5 text-[10px] md:text-xs font-bold tracking-[0.18em] uppercase text-swiss-dark-gray">
          <span>Effective Date: {effectiveDate}</span>
          <span>Last Updated: {lastUpdated}</span>
        </div>
      </header>

      <div className="max-w-[1400px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)] gap-12 lg:gap-20">
        <aside className="hidden lg:block">
          <nav className="sticky top-32 border-l border-swiss-black/10 pl-6" aria-label="On this page">
            <p className="text-[10px] tracking-[0.35em] uppercase text-swiss-blue font-bold mb-5">
              Contents
            </p>
            <div className="space-y-3">
              {sections.map((section) => (
                <a
                  key={section.number}
                  href={`#section-${section.number}`}
                  className="block text-xs leading-relaxed text-swiss-dark-gray hover:text-swiss-blue transition-colors"
                >
                  {section.number}. {section.title}
                </a>
              ))}
            </div>
          </nav>
        </aside>

        <article className="max-w-4xl">
          <section className="pb-12 border-b border-swiss-black/10">
            <p className="text-xl md:text-2xl text-swiss-dark-gray leading-relaxed">
              {introduction}
            </p>
          </section>

          <div className="divide-y divide-swiss-black/10">
            {sections.map((section) => (
              <section
                key={section.number}
                id={`section-${section.number}`}
                className="scroll-mt-32 py-12 md:py-16"
              >
                <div className="grid grid-cols-[48px_minmax(0,1fr)] md:grid-cols-[64px_minmax(0,1fr)] gap-4 md:gap-6">
                  <span className="text-swiss-blue text-sm font-bold pt-1">{section.number}</span>
                  <div>
                    <h2 className="text-3xl md:text-5xl leading-[1] mb-8">{section.title}</h2>
                    <div className="space-y-5 text-base md:text-lg text-swiss-dark-gray leading-relaxed [&_strong]:text-swiss-black [&_strong]:font-bold [&_a]:text-swiss-blue [&_a:hover]:underline">
                      {section.content}
                    </div>
                  </div>
                </div>
              </section>
            ))}
          </div>

          <section className="mt-4 bg-swiss-black text-swiss-bg p-8 md:p-12 rounded-sm">
            <p className="text-lg md:text-xl leading-relaxed">{acknowledgement}</p>
          </section>
        </article>
      </div>
    </main>
  )
}
