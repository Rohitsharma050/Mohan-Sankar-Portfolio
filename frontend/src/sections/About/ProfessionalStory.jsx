import SectionHeading from '../../components/SectionHeading'
import { ABOUT_PAGE_CONTENT } from '../../data/portfolioContent'

/**
 * Section B — Professional Story: editorial narrative tracing progression across
 * engineering delivery, quality leadership, product security, and CISO governance.
 */
export default function ProfessionalStory() {
  const { eyebrow, heading, lead, paragraphs } = ABOUT_PAGE_CONTENT.story

  return (
    <section
      id="professional-story"
      className="border-y border-hairline bg-ivory py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Anchor Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <SectionHeading title={eyebrow} supportingHeading={heading} />

            <div className="mt-8 border-l-2 border-bronze pl-5">
              <p className="font-serif text-xl leading-[1.55] text-obsidian italic sm:text-[1.3125rem]">
                {lead}
              </p>
            </div>
          </div>

          {/* Right Editorial Prose Column */}
          <div className="max-w-[62ch] space-y-6 text-base leading-[1.85] text-slate-ink sm:text-[1.0625rem] lg:col-span-7">
            {paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={
                  index === 0
                    ? 'font-medium text-obsidian/90'
                    : 'text-slate-ink'
                }
              >
                {paragraph}
              </p>
            ))}

            <div className="pt-3">
              <div className="h-px w-20 bg-bronze/40" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
