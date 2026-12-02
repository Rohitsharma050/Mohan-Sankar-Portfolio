import SectionHeading from '../../components/SectionHeading'
import { EXPERTISE_PAGE_CONTENT } from '../../data/portfolioContent'

/**
 * Technology and industry domain context on Soft Porcelain background.
 */
export default function DomainExperience() {
  const { eyebrow, heading, description, pillars } =
    EXPERTISE_PAGE_CONTENT.domainExperience

  return (
    <section
      id="domain-experience"
      className="bg-porcelain py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
        <SectionHeading
          title={eyebrow}
          supportingHeading={heading}
          description={description}
        />

        <div className="mt-12 divide-y divide-border-muted border border-border-muted bg-pure lg:mt-14">
          {pillars.map((pillar) => (
            <article
              key={pillar.number}
              className="grid gap-5 px-6 py-7 transition-colors duration-200 hover:bg-ivory/70 sm:px-8 sm:py-8 lg:grid-cols-12 lg:items-start lg:gap-10"
            >
              <div className="lg:col-span-5">
                <div className="flex items-baseline gap-4">
                  <span className="font-serif text-lg font-medium text-teal">
                    {pillar.number}
                  </span>
                  <h3 className="font-serif text-2xl leading-snug font-medium text-heritage">
                    {pillar.title}
                  </h3>
                </div>

                <div className="mt-4 flex flex-wrap gap-2 pl-8">
                  {pillar.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-border-muted bg-sage px-3 py-1 text-[11px] font-medium tracking-[0.1em] text-heritage uppercase"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <p className="pl-8 text-[0.9375rem] leading-[1.8] text-charcoal lg:col-span-7 lg:pl-0">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
