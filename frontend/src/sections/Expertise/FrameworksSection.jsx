import SectionHeading from '../../components/SectionHeading'
import { EXPERTISE_PAGE_CONTENT } from '../../data/portfolioContent'

/**
 * Structured frameworks, standards, and methodologies ledger explicitly
 * separating formal certifications, audit work, implementation, and domain exposure.
 */
export default function FrameworksSection() {
  const { eyebrow, heading, description, groups } =
    EXPERTISE_PAGE_CONTENT.frameworks

  return (
    <section
      id="frameworks-standards"
      className="border-y border-hairline bg-ivory py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
        <SectionHeading
          title={eyebrow}
          supportingHeading={heading}
          description={description}
        />

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:mt-14">
          {groups.map((group) => (
            <div
              key={group.category}
              className="border border-hairline border-t-2 border-t-bronze bg-pure p-7 sm:p-8"
            >
              <h3 className="font-serif text-2xl leading-snug font-medium text-obsidian">
                {group.category}
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-slate-ink/80 italic">
                {group.note}
              </p>

              <dl className="mt-6 divide-y divide-hairline border-t border-hairline">
                {group.items.map((item) => (
                  <div key={item.name} className="py-3.5 last:pb-0">
                    <dt className="text-sm font-semibold tracking-[0.02em] text-obsidian">
                      {item.name}
                    </dt>
                    <dd className="mt-1 text-[0.875rem] leading-[1.6] text-slate-ink">
                      {item.detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
