import SectionHeading from '../../components/SectionHeading'
import { EXPERIENCE_PAGE_CONTENT } from '../../data/portfolioContent'

/**
 * Dark Deep Forest Olive editorial career impact ledger displaying verified metrics
 * in Champagne Gold serif typography.
 */
export default function CareerImpact() {
  const { eyebrow, heading, description, metrics } = EXPERIENCE_PAGE_CONTENT.impact

  return (
    <section
      id="career-impact"
      className="bg-forest py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
        <SectionHeading
          theme="dark"
          title={eyebrow}
          supportingHeading={heading}
          description={description}
        />

        <dl className="mt-12 grid gap-px border border-olive/40 bg-olive/35 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="bg-forest-deep p-7 transition-colors duration-200 hover:bg-forest sm:p-8"
            >
              <dt className="font-serif text-4xl leading-none font-medium tracking-[-0.02em] text-gold sm:text-[2.75rem]">
                {metric.value}
              </dt>
              <dd className="mt-4 text-[0.9375rem] leading-[1.65] text-sage-muted">
                {metric.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
