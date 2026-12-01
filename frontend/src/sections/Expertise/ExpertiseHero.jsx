import { ArrowDownRight } from 'lucide-react'
import { EXPERTISE_PAGE_CONTENT } from '../../data/portfolioContent'

/**
 * Editorial Expertise Hero with asymmetric discipline index panel and generous whitespace.
 */
export default function ExpertiseHero() {
  const { eyebrow, heading, intro, indexHeading, quickLinks } =
    EXPERTISE_PAGE_CONTENT.hero

  return (
    <section className="overflow-x-clip bg-alabaster pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
      <div className="mx-auto grid max-w-6xl items-start gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-12">
        {/* Left Column — Editorial Introduction */}
        <div className="animate-fade-up lg:col-span-7">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-bronze" aria-hidden="true" />
            <p className="text-xs font-semibold tracking-[0.22em] text-bronze uppercase">
              {eyebrow}
            </p>
          </div>

          <h1 className="mt-5 font-serif text-4xl leading-[1.08] font-medium tracking-[-0.02em] text-obsidian sm:text-5xl lg:text-[3.875rem]">
            {heading}
          </h1>

          <div className="my-7 h-px w-16 bg-hairline" aria-hidden="true" />

          <p className="max-w-[58ch] text-base leading-[1.82] text-slate-ink sm:text-[1.0625rem]">
            {intro}
          </p>
        </div>

        {/* Right Column — Architectural Page Index */}
        <aside className="animate-fade-up-delayed lg:col-span-5 lg:pt-4">
          <nav
            aria-label="Expertise Sections"
            className="border border-hairline border-t-2 border-t-bronze bg-pure p-7 sm:p-8"
          >
            <p className="text-[11px] font-semibold tracking-[0.18em] text-bronze uppercase">
              {indexHeading}
            </p>

            <ul className="mt-5 divide-y divide-hairline">
              {quickLinks.map((item, idx) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="group flex items-center justify-between py-3.5 text-sm font-medium text-obsidian transition-colors duration-200 hover:text-bronze"
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-serif text-base text-bronze">
                        0{idx + 1}
                      </span>
                      <span>{item.label}</span>
                    </span>
                    <ArrowDownRight
                      className="h-4 w-4 text-bronze/75 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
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
