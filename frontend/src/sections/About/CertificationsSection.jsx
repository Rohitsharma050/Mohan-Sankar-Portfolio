import SectionHeading from '../../components/SectionHeading'
import { ABOUT_PAGE_CONTENT } from '../../data/portfolioContent'

/**
 * Section F — Certifications & Professional Development showcased on Deep Forest Olive.
 */
export default function CertificationsSection() {
  const { eyebrow, heading, description, items } =
    ABOUT_PAGE_CONTENT.certifications

  return (
    <section
      id="certifications"
      className="bg-forest py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
        <SectionHeading
          theme="dark"
          title={eyebrow}
          supportingHeading={heading}
          description={description}
        />

        <div className="mt-12 divide-y divide-border-beige border border-gold/35 bg-cream lg:mt-14">
          {items.map((item) => (
            <div
              key={item.code}
              className="grid gap-2 px-6 py-5 transition-colors duration-200 hover:bg-pure sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:px-8"
            >
              <span className="text-xs font-semibold tracking-[0.16em] text-olive uppercase sm:col-span-2">
                {item.code}
              </span>

              <h3 className="font-serif text-[1.375rem] leading-snug font-medium text-forest sm:col-span-6">
                {item.title}
              </h3>

              <p className="text-xs font-medium tracking-[0.06em] text-charcoal/80 uppercase sm:col-span-4 sm:text-right">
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
