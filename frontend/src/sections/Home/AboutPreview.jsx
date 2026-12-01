import { ArrowRight } from 'lucide-react'
import Button from '../../components/Button'
import SectionHeading from '../../components/SectionHeading'
import { ABOUT_PREVIEW_CONTENT } from '../../data/portfolioContent'

/**
 * Editorial Home page introduction summarizing executive credentials and biography.
 */
export default function AboutPreview() {
  const { eyebrow, heading, summaryParagraphs, credentials, cta } =
    ABOUT_PREVIEW_CONTENT

  return (
    <section
      id="about-preview"
      className="border-y border-hairline bg-ivory py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left column — Narrative & CTA */}
          <div className="lg:col-span-7">
            <SectionHeading title={eyebrow} supportingHeading={heading} />

            <div className="mt-7 max-w-[60ch] space-y-5 text-base leading-[1.82] text-slate-ink sm:text-[1.0625rem]">
              {summaryParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-9">
              <Button to={cta.to} variant="subtle" className="group">
                <span>{cta.label}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Button>
            </div>
          </div>

          {/* Right column — Editorial credential summary ledger */}
          <aside className="lg:col-span-5 lg:pt-2">
            <div className="border border-hairline border-t-2 border-t-bronze bg-pure p-7 sm:p-8">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-bronze uppercase">
                Executive Snapshot
              </p>

              <dl className="mt-6 divide-y divide-hairline">
                {credentials.map((item) => (
                  <div key={item.label} className="py-4 first:pt-0 last:pb-0">
                    <dt className="text-[11px] font-medium tracking-[0.14em] text-slate-ink/75 uppercase">
                      {item.label}
                    </dt>
                    <dd className="mt-1.5 font-serif text-[1.25rem] leading-snug font-medium text-obsidian">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
