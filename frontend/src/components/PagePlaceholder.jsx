import { ArrowLeft } from 'lucide-react'
import Button from './Button'
import SectionHeading from './SectionHeading'

/**
 * Minimal editorial status layout used for fallback routes such as 404 Not Found.
 */
export default function PagePlaceholder({ eyebrow, title, description }) {
  return (
    <section className="bg-ivory py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-6 sm:px-8 lg:px-12">
        <div className="border border-border-beige border-t-2 border-t-gold bg-pure p-8 sm:p-12">
          <SectionHeading
            title={eyebrow}
            supportingHeading={title}
            description={description}
          />

          <div className="mt-10 border-t border-border-beige pt-7">
            <Button to="/" variant="subtle" className="group">
              <ArrowLeft
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1"
                aria-hidden="true"
              />
              <span>Return to Home</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
