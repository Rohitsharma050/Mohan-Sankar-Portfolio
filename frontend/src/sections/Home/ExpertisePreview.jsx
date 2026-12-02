import { ArrowRight } from 'lucide-react'
import Button from '../../components/Button'
import SectionHeading from '../../components/SectionHeading'
import { EXPERTISE_PREVIEW_CONTENT } from '../../data/portfolioContent'

/**
 * Soft Sage editorial six-domain expertise ledger using crisp borders and restrained typography.
 */
export default function ExpertisePreview() {
  const { eyebrow, heading, description, domains, cta } =
    EXPERTISE_PREVIEW_CONTENT

  return (
    <section
      id="expertise-preview"
      className="border-y border-border-muted bg-sage py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
        <SectionHeading
          title={eyebrow}
          supportingHeading={heading}
          description={description}
        />

        {/* Architectural hairline grid */}
        <div className="mt-12 grid gap-px border border-border-muted bg-border-muted md:grid-cols-2 lg:mt-14">
          {domains.map((domain) => (
            <article
              key={domain.number}
              className="bg-pure p-7 transition-colors duration-200 hover:bg-porcelain sm:p-8"
            >
              <div className="flex items-baseline gap-4">
                <span className="font-serif text-lg font-medium text-teal">
                  {domain.number}
                </span>
                <h3 className="font-serif text-2xl leading-snug font-medium text-heritage">
                  {domain.title}
                </h3>
              </div>

              <p className="mt-3.5 pl-8 text-[0.9375rem] leading-[1.75] text-charcoal">
                {domain.summary}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-10">
          <Button to={cta.to} variant="subtle" className="group">
            <span>{cta.label}</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Button>
        </div>
      </div>
    </section>
  )
}
