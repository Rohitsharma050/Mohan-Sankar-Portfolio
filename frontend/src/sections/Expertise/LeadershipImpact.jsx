import SectionHeading from '../../components/SectionHeading'
import { EXPERTISE_PAGE_CONTENT } from '../../data/portfolioContent'

/**
 * Editorial leadership breadth section highlighting historical organizational scale
 * without presenting past figures as current headcount.
 */
export default function LeadershipImpact() {
  const { eyebrow, heading, description, examples } =
    EXPERTISE_PAGE_CONTENT.impact

  return (
    <section
      id="leadership-impact"
      className="border-y border-hairline bg-ivory py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <SectionHeading
              title={eyebrow}
              supportingHeading={heading}
              description={description}
            />
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-hairline border border-hairline bg-pure">
              {examples.map((item) => (
                <article key={item.highlight} className="px-6 py-6 sm:px-8 sm:py-7">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <h3 className="font-serif text-2xl font-medium text-obsidian">
                      {item.highlight}
                    </h3>
                    <span className="shrink-0 text-[11px] font-semibold tracking-[0.14em] text-bronze uppercase">
                      {item.context}
                    </span>
                  </div>

                  <p className="mt-2.5 text-[0.9375rem] leading-[1.75] text-slate-ink">
                    {item.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
