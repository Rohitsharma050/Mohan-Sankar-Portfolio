import SectionHeading from '../../components/SectionHeading'
import { ABOUT_PAGE_CONTENT } from '../../data/portfolioContent'

/**
 * Section D — Professional Focus on Soft Porcelain background.
 */
export default function ProfessionalFocus() {
  const { eyebrow, heading, description, areas } = ABOUT_PAGE_CONTENT.focus

  return (
    <section
      id="professional-focus"
      className="bg-porcelain py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
        <SectionHeading
          title={eyebrow}
          supportingHeading={heading}
          description={description}
        />

        <div className="mt-12 divide-y divide-border-muted border border-border-muted bg-pure lg:mt-14">
          {areas.map((area) => (
            <article
              key={area.number}
              className="grid gap-4 px-6 py-6 transition-colors duration-200 hover:bg-ivory/70 sm:px-8 sm:py-7 md:grid-cols-12 md:items-baseline md:gap-8"
            >
              <div className="flex items-baseline gap-4 md:col-span-5">
                <span className="font-serif text-lg font-medium text-teal">
                  {area.number}
                </span>
                <h3 className="font-serif text-2xl leading-snug font-medium text-heritage">
                  {area.title}
                </h3>
              </div>

              <p className="pl-8 text-[0.9375rem] leading-[1.75] text-charcoal md:col-span-7 md:pl-0">
                {area.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
