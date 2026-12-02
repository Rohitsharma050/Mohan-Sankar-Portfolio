import SectionHeading from '../../components/SectionHeading'
import { ABOUT_PAGE_CONTENT } from '../../data/portfolioContent'

/**
 * Long-form editorial section presenting the client-provided executive biography verbatim.
 */
export default function ExecutiveBiography() {
  const { eyebrow, heading, milestones, paragraphs } =
    ABOUT_PAGE_CONTENT.executiveBiography

  return (
    <section
      id="executive-biography"
      className="border-t border-border-muted bg-porcelain py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Editorial Heading & Milestone Index */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <SectionHeading title={eyebrow} supportingHeading={heading} />

            <ol
              aria-label="Biography Milestones"
              className="mt-9 space-y-3.5 border-l border-stone pl-5"
            >
              {milestones.map((item) => (
                <li key={`${item.year}-${item.label}`} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute top-2 -left-[25px] h-2 w-2 rounded-full border border-gold bg-porcelain"
                  />
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                    <span className="font-serif text-base font-semibold text-teal">
                      {item.year}
                    </span>
                    <span className="text-xs leading-snug text-charcoal/85">
                      {item.label}
                    </span>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Right Long-Form Editorial Manuscript */}
          <article className="border border-border-muted border-t-2 border-t-gold bg-pure p-7 sm:p-10 lg:col-span-7 lg:p-12">
            <div className="max-w-[65ch] space-y-6 text-[1.03125rem] leading-[1.86] text-charcoal sm:text-[1.0625rem]">
              {paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-9 h-px w-20 bg-gold/75" aria-hidden="true" />
          </article>
        </div>
      </div>
    </section>
  )
}
