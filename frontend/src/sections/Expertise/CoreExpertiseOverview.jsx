import SectionHeading from '../../components/SectionHeading'
import { EXPERTISE_PAGE_CONTENT } from '../../data/portfolioContent'

/**
 * Architectural six-domain overview grid detailing core capabilities across
 * security, GRC, quality excellence, product security, continuity, and delivery.
 */
export default function CoreExpertiseOverview() {
  const { eyebrow, heading, description, domains } =
    EXPERTISE_PAGE_CONTENT.overview

  return (
    <section
      id="expertise-overview"
      className="border-y border-hairline bg-ivory py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
        <SectionHeading
          title={eyebrow}
          supportingHeading={heading}
          description={description}
        />

        <div className="mt-12 grid gap-px border border-hairline bg-hairline md:grid-cols-2 lg:mt-14">
          {domains.map((domain) => (
            <article
              key={domain.code}
              className="flex flex-col justify-between bg-pure p-7 transition-colors duration-200 hover:bg-ivory/55 sm:p-9"
            >
              <div>
                <div className="flex items-baseline justify-between border-b border-hairline pb-4">
                  <span className="text-xs font-semibold tracking-[0.2em] text-bronze uppercase">
                    Domain {domain.code}
                  </span>
                  <span className="h-px w-8 bg-taupe" aria-hidden="true" />
                </div>

                <h3 className="mt-5 font-serif text-2xl leading-snug font-medium text-obsidian sm:text-[1.625rem]">
                  {domain.title}
                </h3>

                <p className="mt-3 text-[0.9375rem] leading-[1.75] text-slate-ink">
                  {domain.summary}
                </p>

                <ul className="mt-5 space-y-2 border-t border-hairline pt-5">
                  {domain.capabilities.map((capability) => (
                    <li
                      key={capability}
                      className="flex items-baseline gap-3 text-sm leading-[1.6] text-slate-ink"
                    >
                      <span
                        className="mt-2 h-px w-2.5 shrink-0 self-start bg-bronze"
                        aria-hidden="true"
                      />
                      <span>{capability}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
