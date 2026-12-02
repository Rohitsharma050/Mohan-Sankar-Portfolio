import { ArrowRight } from 'lucide-react'
import Button from '../../components/Button'
import { CONTACT_CTA_CONTENT } from '../../data/portfolioContent'

/**
 * Understated Warm Ivory closing call-to-action linking to the Contact page.
 */
export default function ContactCTA() {
  const { eyebrow, heading, description, cta } = CONTACT_CTA_CONTENT

  return (
    <section
      id="contact-cta"
      className="border-t border-border-muted bg-ivory py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-8 border border-border-muted border-l-2 border-l-gold bg-pure p-8 sm:p-12 lg:flex-row lg:items-center lg:p-14">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-teal uppercase">
              {eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-[1.15] font-medium tracking-[-0.015em] text-heritage sm:text-4xl">
              {heading}
            </h2>
            <p className="mt-4 text-base leading-[1.75] text-charcoal">
              {description}
            </p>
          </div>

          <div className="shrink-0">
            <Button to={cta.to} variant="primary" className="group">
              <span>{cta.label}</span>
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
