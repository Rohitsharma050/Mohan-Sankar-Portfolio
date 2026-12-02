import SectionHeading from '../../components/SectionHeading'
import { EXPERTISE_PAGE_CONTENT } from '../../data/portfolioContent'

/**
 * In-depth editorial chapters covering the four primary domains on Soft Sage.
 */
export default function DetailedExpertise() {
  const { eyebrow, heading, description, areas } =
    EXPERTISE_PAGE_CONTENT.deepDives

  return (
    <section
      id="detailed-expertise"
      className="border-y border-border-beige bg-sage py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
        <SectionHeading
          title={eyebrow}
          supportingHeading={heading}
          description={description}
        />

        <div className="mt-14 space-y-12 lg:mt-16 lg:space-y-14">
          {areas.map((area) => (
            <article
              key={area.index}
              className="grid gap-8 border border-border-beige bg-pure p-7 sm:p-9 lg:grid-cols-12 lg:gap-12 lg:p-11"
            >
              {/* Left Anchor */}
              <div className="lg:col-span-4">
                <span className="font-serif text-3xl font-medium text-olive">
                  {area.index}
                </span>
                <h3 className="mt-3 font-serif text-2xl leading-snug font-medium text-forest sm:text-[1.75rem]">
                  {area.title}
                </h3>
                <p className="mt-3 border-l-2 border-gold pl-4 text-xs font-semibold tracking-[0.14em] text-olive uppercase">
                  {area.mandate}
                </p>
              </div>

              {/* Right 4-Part Breakdown */}
              <dl className="grid gap-6 border-t border-border-beige pt-6 sm:grid-cols-2 lg:col-span-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                <div>
                  <dt className="text-[11px] font-semibold tracking-[0.16em] text-olive uppercase">
                    Scope of the Discipline
                  </dt>
                  <dd className="mt-2 text-[0.9375rem] leading-[1.75] text-charcoal">
                    {area.involves}
                  </dd>
                </div>

                <div>
                  <dt className="text-[11px] font-semibold tracking-[0.16em] text-olive uppercase">
                    My Relevant Experience
                  </dt>
                  <dd className="mt-2 text-[0.9375rem] leading-[1.75] text-charcoal">
                    {area.experience}
                  </dd>
                </div>

                <div>
                  <dt className="text-[11px] font-semibold tracking-[0.16em] text-olive uppercase">
                    Responsibilities Handled
                  </dt>
                  <dd className="mt-2 text-[0.9375rem] leading-[1.75] text-charcoal">
                    {area.responsibilities}
                  </dd>
                </div>

                <div>
                  <dt className="text-[11px] font-semibold tracking-[0.16em] text-olive uppercase">
                    Organizational Contribution
                  </dt>
                  <dd className="mt-2 text-[0.9375rem] leading-[1.75] text-charcoal">
                    {area.contribution}
                  </dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
