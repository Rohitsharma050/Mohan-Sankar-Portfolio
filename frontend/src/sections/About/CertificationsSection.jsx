import SectionHeading from '../../components/SectionHeading'
import { ABOUT_PAGE_CONTENT } from '../../data/portfolioContent'

/**
 * Section F — Certifications & Professional Development: clean typographic ledger
 * listing only verified credentials without fabricated badges or issuing marks.
 */
export default function CertificationsSection() {
  const { eyebrow, heading, description, items } =
    ABOUT_PAGE_CONTENT.certifications

  return (
    <section
      id="certifications"
      className="border-y border-hairline bg-ivory py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
        <SectionHeading
          title={eyebrow}
          supportingHeading={heading}
          description={description}
        />

        <div className="mt-12 divide-y divide-hairline border border-hairline bg-pure lg:mt-14">
          {items.map((item) => (
            <div
              key={item.code}
              className="grid gap-2 px-6 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:px-8"
            >
              <span className="text-xs font-semibold tracking-[0.16em] text-bronze uppercase sm:col-span-2">
                {item.code}
              </span>

              <h3 className="font-serif text-[1.375rem] leading-snug font-medium text-obsidian sm:col-span-6">
                {item.title}
              </h3>

              <p className="text-xs font-medium tracking-[0.06em] text-slate-ink/80 uppercase sm:col-span-4 sm:text-right">
                {item.domain}
              </p>
            </div>
          ))}
        </div>

        {/* TODO: Add verified credential issuing-body details and additional confirmed certifications once approved by the client.
            Section: About - CertificationsSection
            Pending: Confirm Six Sigma Green Belt, ISO 22301, ISO 27701, SSAE 18 / SOC 2 status and issuing-organization validity dates.
            Hidden UI note: 'Additional credentials and specific issuing-body renewal details are pending direct confirmation.'
        */}
      </div>
    </section>
  )
}
