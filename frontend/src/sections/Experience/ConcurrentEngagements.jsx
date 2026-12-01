import SectionHeading from '../../components/SectionHeading'
import { EXPERIENCE_PAGE_CONTENT } from '../../data/portfolioContent'

/**
 * Visually distinct section presenting concurrent contract and part-time audit engagements
 * separate from full-time employment history.
 */
export default function ConcurrentEngagements() {
  const { eyebrow, heading, description, items } =
    EXPERIENCE_PAGE_CONTENT.engagements

  return (
    <section
      id="additional-engagements"
      className="bg-alabaster py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
        <SectionHeading
          title={eyebrow}
          supportingHeading={heading}
          description={description}
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-14 lg:gap-8">
          {items.map((engagement) => (
            <article
              key={engagement.organization}
              className="border border-hairline border-t-2 border-t-bronze bg-pure p-7 sm:p-8"
            >
              <p className="text-[11px] font-semibold tracking-[0.16em] text-bronze uppercase">
                {engagement.duration}
              </p>

              <h3 className="mt-3 font-serif text-2xl leading-snug font-medium text-obsidian sm:text-[1.625rem]">
                {engagement.organization}
              </h3>

              <p className="mt-1.5 text-sm font-semibold tracking-[0.04em] text-slate-ink uppercase">
                {engagement.role}
              </p>

              <ul className="mt-5 space-y-2.5 border-t border-hairline pt-5">
                {engagement.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-baseline gap-3 text-[0.9375rem] leading-[1.65] text-slate-ink"
                  >
                    <span
                      className="mt-2.5 h-px w-3 shrink-0 self-start bg-bronze"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
