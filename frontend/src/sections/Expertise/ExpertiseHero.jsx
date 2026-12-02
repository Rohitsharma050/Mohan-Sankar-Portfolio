import { ArrowDownRight } from 'lucide-react'
import { EXPERTISE_PAGE_CONTENT } from '../../data/portfolioContent'

/**
 * Editorial Expertise Hero in Deep Heritage Green paired with a Soft Porcelain discipline index.
 */
export default function ExpertiseHero() {
  const { eyebrow, heading, intro, indexHeading, quickLinks } =
    EXPERTISE_PAGE_CONTENT.hero

  return (
    <section className="overflow-x-clip bg-heritage pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
      <div className="mx-auto grid max-w-6xl items-start gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-12">
        {/* Left Column — Editorial Introduction */}
        <div className="animate-fade-up lg:col-span-7">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            <p className="text-xs font-semibold tracking-[0.22em] text-light-muted uppercase">
              {eyebrow}
            </p>
          </div>

          <h1 className="mt-5 font-serif text-4xl leading-[1.08] font-medium tracking-[-0.02em] text-ivory sm:text-5xl lg:text-[3.875rem]">
            {heading}
          </h1>

          <div className="my-7 h-px w-16 bg-teal/50" aria-hidden="true" />

          <p className="max-w-[58ch] text-base leading-[1.82] text-light-muted sm:text-[1.0625rem]">
            {intro}
          </p>
        </div>

        {/* Right Column — Architectural Page Index */}
        <aside className="animate-fade-up-delayed lg:col-span-5 lg:pt-4">
          <nav
            aria-label="Expertise Sections"
            className="border border-gold/50 border-t-2 border-t-gold bg-porcelain p-7 sm:p-8"
          >
            <p className="text-[11px] font-semibold tracking-[0.18em] text-teal uppercase">
              {indexHeading}
            </p>

            <ul className="mt-5 divide-y divide-border-muted">
              {quickLinks.map((item, idx) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="group flex items-center justify-between py-3.5 text-sm font-medium text-heritage transition-colors duration-200 hover:text-teal"
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-serif text-base text-teal">
                        0{idx + 1}
                      </span>
                      <span>{item.label}</span>
                    </span>
                    <ArrowDownRight
                      className="h-4 w-4 text-teal transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      </div>
    </section>
  )
}
