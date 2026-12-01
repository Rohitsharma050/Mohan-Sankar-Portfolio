import { ArrowRight } from 'lucide-react'
import Button from '../../components/Button'
import SectionHeading from '../../components/SectionHeading'
import { CAREER_HIGHLIGHTS_CONTENT } from '../../data/portfolioContent'

/**
 * Selected executive career highlights and verified impact figures,
 * structured without assuming overlapping roles are sequential employment.
 */
export default function CareerHighlights() {
  const { eyebrow, heading, description, impactMetrics, milestones, cta } =
    CAREER_HIGHLIGHTS_CONTENT

  return (
    <section
      id="career-highlights"
      className="bg-alabaster py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            title={eyebrow}
            supportingHeading={heading}
            description={description}
          />

          <div className="shrink-0">
            <Button to={cta.to} variant="secondary" className="group">
              <span>{cta.label}</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Button>
          </div>
        </div>

        {/* Verified Impact Strip */}
        <dl className="mt-12 grid grid-cols-2 gap-6 border-y border-hairline bg-ivory/75 px-6 py-7 sm:px-8 lg:mt-14 lg:grid-cols-4 lg:gap-8">
          {impactMetrics.map((metric) => (
            <div key={metric.label}>
              <dt className="font-serif text-3xl font-medium tracking-[-0.015em] text-bronze sm:text-[2.125rem]">
                {metric.value}
              </dt>
              <dd className="mt-1.5 text-xs leading-snug font-medium tracking-[0.06em] text-obsidian/85 uppercase">
                {metric.label}
              </dd>
            </div>
          ))}
        </dl>

        {/* Organization Leadership Ledger */}
        <div className="mt-10 divide-y divide-hairline border border-hairline bg-pure">
          {milestones.map((item) => (
            <article
              key={item.organization}
              className="grid gap-4 px-6 py-6 transition-colors duration-200 hover:bg-ivory/60 sm:px-8 sm:py-7 md:grid-cols-12 md:items-baseline md:gap-8"
            >
              <div className="md:col-span-4">
                <h3 className="font-serif text-2xl font-medium text-obsidian">
                  {item.organization}
                </h3>
                <p className="mt-1 text-[11px] font-semibold tracking-[0.15em] text-bronze uppercase">
                  {item.period}
                </p>
              </div>

              <div className="md:col-span-8">
                <p className="text-sm font-semibold tracking-[0.04em] text-obsidian uppercase">
                  {item.role}
                </p>
                <p className="mt-2 text-[0.9375rem] leading-[1.75] text-slate-ink">
                  {item.summary}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
