import SectionHeading from '../../components/SectionHeading'
import { EXPERIENCE_PAGE_CONTENT } from '../../data/portfolioContent'

/**
 * Chronological vertical career timeline with nested concurrent leadership
 * responsibility clearly scoped inside the eNoah milestone.
 */
export default function CareerTimeline() {
  const { eyebrow, heading, description, roles } = EXPERIENCE_PAGE_CONTENT.timeline

  return (
    <section
      id="career-timeline"
      className="border-y border-hairline bg-ivory py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
        <SectionHeading
          title={eyebrow}
          supportingHeading={heading}
          description={description}
        />

        <div className="relative mt-14 lg:mt-16">
          {/* Mobile continuous taupe line */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-2 w-px -translate-x-1/2 bg-taupe md:hidden"
          />

          {/* Desktop continuous taupe line */}
          <div
            aria-hidden="true"
            className="absolute top-4 bottom-4 left-56 hidden w-px -translate-x-1/2 bg-taupe md:block lg:left-60"
          />

          <ol className="space-y-9 sm:space-y-11">
            {roles.map((item) => (
              <li
                key={`${item.organization}-${item.duration}`}
                className="relative pl-8 md:flex md:items-start md:pl-0"
              >
                {/* Desktop Organization & Duration Column */}
                <div className="hidden md:block md:w-56 md:shrink-0 md:pt-4 md:pr-10 md:text-right lg:w-60">
                  <span className="text-[11px] font-semibold tracking-[0.18em] text-bronze/80 uppercase">
                    {item.index}
                  </span>
                  <p className="mt-1 font-serif text-2xl leading-snug font-medium text-obsidian lg:text-[1.625rem]">
                    {item.organization}
                  </p>
                  <p className="mt-1.5 text-[11px] font-semibold tracking-[0.14em] text-bronze uppercase">
                    {item.duration}
                  </p>
                </div>

                {/* Bronze timeline marker */}
                <div
                  aria-hidden="true"
                  className="absolute top-5 left-2 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border border-bronze/45 bg-ivory md:top-6 md:left-56 lg:left-60"
                >
                  <span className="h-2 w-2 rounded-full bg-bronze" />
                </div>

                {/* Role Details Card */}
                <div className="w-full md:pl-11 lg:pl-12">
                  <article className="border border-hairline bg-pure p-6 transition-colors duration-200 hover:border-bronze/40 sm:p-8">
                    {/* Mobile Organization & Duration Header */}
                    <div className="mb-3 border-b border-hairline pb-3 md:hidden">
                      <div className="flex items-baseline justify-between gap-3">
                        <p className="font-serif text-2xl font-medium text-obsidian">
                          {item.organization}
                        </p>
                        <span className="text-[11px] font-semibold tracking-[0.16em] text-bronze/80 uppercase">
                          {item.index}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] font-semibold tracking-[0.14em] text-bronze uppercase">
                        {item.duration}
                      </p>
                    </div>

                    <h3 className="font-serif text-[1.4375rem] leading-snug font-medium text-obsidian sm:text-[1.625rem]">
                      {item.role}
                    </h3>

                    <p className="mt-3 text-[0.9375rem] leading-[1.75] text-slate-ink">
                      {item.summary}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {item.highlights.map((point) => (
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

                    {/* Nested Concurrent Responsibility inside eNoah */}
                    {item.concurrentResponsibility && (
                      <div className="mt-7 border border-hairline border-l-2 border-l-bronze bg-ivory p-5 sm:p-6">
                        <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between">
                          <span className="text-[10.5px] font-semibold tracking-[0.16em] text-bronze uppercase">
                            {item.concurrentResponsibility.badge}
                          </span>
                          <span className="text-[11px] font-semibold tracking-[0.14em] text-slate-ink/75 uppercase">
                            {item.concurrentResponsibility.duration}
                          </span>
                        </div>

                        <h4 className="mt-2 font-serif text-xl leading-snug font-medium text-obsidian sm:text-[1.375rem]">
                          {item.concurrentResponsibility.role}
                        </h4>

                        <p className="mt-2.5 text-sm leading-[1.7] text-slate-ink">
                          {item.concurrentResponsibility.summary}
                        </p>

                        <ul className="mt-4 space-y-2">
                          {item.concurrentResponsibility.highlights.map((point) => (
                            <li
                              key={point}
                              className="flex items-baseline gap-3 text-sm leading-[1.65] text-slate-ink"
                            >
                              <span
                                className="mt-2 h-px w-2.5 shrink-0 self-start bg-bronze"
                                aria-hidden="true"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </article>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
