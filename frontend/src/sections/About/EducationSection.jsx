import SectionHeading from '../../components/SectionHeading'
import { ABOUT_PAGE_CONTENT } from '../../data/portfolioContent'

/**
 * Section E — Education on Warm Ivory background.
 */
export default function EducationSection() {
  const { eyebrow, heading, degrees } = ABOUT_PAGE_CONTENT.education

  return (
    <section
      id="education"
      className="border-t border-border-muted bg-ivory py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <SectionHeading title={eyebrow} supportingHeading={heading} />
          </div>

          <div className="lg:col-span-7">
            <ol className="divide-y divide-border-muted border border-border-muted bg-pure">
              {degrees.map((item) => (
                <li
                  key={item.year}
                  className="grid gap-3 px-6 py-7 sm:grid-cols-[110px_1fr] sm:items-baseline sm:gap-8 sm:px-8"
                >
                  <span className="font-serif text-3xl font-medium tracking-[-0.015em] text-teal">
                    {item.year}
                  </span>

                  <div>
                    <h3 className="font-serif text-2xl leading-snug font-medium text-heritage">
                      {item.degree}
                    </h3>
                    <p className="mt-2 text-[0.9375rem] leading-[1.7] text-charcoal">
                      {item.focus}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
