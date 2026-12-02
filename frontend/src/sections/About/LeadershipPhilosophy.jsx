import SectionHeading from '../../components/SectionHeading'
import { ABOUT_PAGE_CONTENT } from '../../data/portfolioContent'

/**
 * Section C — Leadership Philosophy on Soft Sage background.
 */
export default function LeadershipPhilosophy() {
  const { eyebrow, heading, description, principles } =
    ABOUT_PAGE_CONTENT.philosophy

  return (
    <section
      id="leadership-philosophy"
      className="border-y border-border-muted bg-sage py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
        <SectionHeading
          title={eyebrow}
          supportingHeading={heading}
          description={description}
        />

        <div className="mt-12 grid gap-px border border-border-muted bg-border-muted md:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {principles.map((item) => (
            <article
              key={item.number}
              className="flex flex-col justify-between bg-pure p-7 transition-colors duration-200 hover:bg-porcelain sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between border-b border-border-muted pb-4">
                  <span className="font-serif text-lg font-medium text-teal">
                    {item.number}
                  </span>
                  <span className="h-px w-8 bg-gold/70" aria-hidden="true" />
                </div>

                <h3 className="mt-5 font-serif text-[1.4375rem] leading-snug font-medium text-heritage">
                  {item.title}
                </h3>

                <p className="mt-3 text-[0.9375rem] leading-[1.75] text-charcoal">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
