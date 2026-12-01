import { ArrowLeft, ArrowRight } from 'lucide-react'
import Button from '../../components/Button'
import { CONTACT_PAGE_CONTENT } from '../../data/portfolioContent'

/**
 * Closing CTA section on the Contact page linking back to Home and Insights.
 */
export default function ContactClosingCTA() {
  const { eyebrow, heading, description, primaryAction, secondaryAction } =
    CONTACT_PAGE_CONTENT.closingCta

  return (
    <section className="bg-alabaster py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
        <div className="border border-hairline border-l-2 border-l-bronze bg-pure p-8 sm:p-12 lg:p-14">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-bronze uppercase">
              {eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-[1.15] font-medium tracking-[-0.015em] text-obsidian sm:text-4xl">
              {heading}
            </h2>
            <p className="mt-4 max-w-[58ch] text-base leading-[1.75] text-slate-ink">
              {description}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button to={primaryAction.to} variant="primary" className="group">
              <ArrowLeft
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1"
                aria-hidden="true"
              />
              <span>{primaryAction.label}</span>
            </Button>

            <Button to={secondaryAction.to} variant="secondary" className="group">
              <span>{secondaryAction.label}</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
