import { ArrowUpRight, Mail } from 'lucide-react'
import ContactForm from '../../components/ContactForm'
import SectionHeading from '../../components/SectionHeading'
import { CONTACT_PAGE_CONTENT } from '../../data/portfolioContent'

/**
 * Two-column Contact workspace pairing conversation topics on Warm Ivory
 * with a Deep Forest Olive Direct Channels panel (or ContactForm when configured).
 */
export default function ContactWorkspace() {
  const { topics, channels, form } = CONTACT_PAGE_CONTENT
  const hasVisibleChannels = Boolean(channels.email || channels.linkedInUrl)
  const isFormEnabled = Boolean(form.deliveryConfigured)

  return (
    <section
      id="contact-workspace"
      className="bg-ivory py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-12">
        {/* Conversation Topics Column */}
        <div className={isFormEnabled ? 'space-y-10 lg:col-span-5' : 'lg:col-span-7'}>
          <div>
            <SectionHeading
              title={topics.eyebrow}
              supportingHeading={topics.heading}
              description={topics.intro}
            />

            <ul
              className={
                isFormEnabled
                  ? 'mt-7 divide-y divide-border-beige border-y border-border-beige bg-pure'
                  : 'mt-8 grid gap-px border border-border-beige bg-border-beige sm:grid-cols-2'
              }
            >
              {topics.items.map((topic, index) => (
                <li
                  key={topic}
                  className="flex items-baseline gap-4 bg-pure px-5 py-4 text-[0.9375rem] text-forest"
                >
                  <span className="font-serif text-base font-medium text-olive">
                    0{index + 1}
                  </span>
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
          </div>

          {isFormEnabled && hasVisibleChannels && (
            <DirectChannelsCard channels={channels} />
          )}
        </div>

        {/* Right Column — Correspondence Form (when configured) or Deep Forest Direct Channels */}
        <div className={isFormEnabled ? 'lg:col-span-7' : 'lg:col-span-5 lg:pt-2'}>
          {isFormEnabled ? (
            <ContactForm />
          ) : (
            /* TODO: Enable ContactForm once a backend or form delivery service is configured.
               Section: Contact - ContactWorkspace
               Pending: Connect approved email/form provider (Formspree, Web3Forms, or custom API) and set CONTACT_PAGE_CONTENT.form.deliveryConfigured = true.
               Hidden component: <ContactForm /> (temporarily hidden so visitors do not see an unconfigured form notice or non-sending submit button).
            */
            hasVisibleChannels && <DirectChannelsCard channels={channels} prominent />
          )}
        </div>
      </div>
    </section>
  )
}

function DirectChannelsCard({ channels, prominent = false }) {
  return (
    <div
      className={
        prominent
          ? 'border border-gold/45 border-t-2 border-t-gold bg-forest p-7 text-ivory sm:p-9'
          : 'border border-border-beige bg-pure p-6 sm:p-7'
      }
    >
      <p
        className={`text-[11px] font-semibold tracking-[0.18em] uppercase ${
          prominent ? 'text-gold' : 'text-olive'
        }`}
      >
        {channels.eyebrow}
      </p>

      {prominent && (
        <>
          <h3 className="mt-2 font-serif text-3xl leading-tight font-medium text-ivory">
            Connect Directly.
          </h3>
          <p className="mt-3 text-sm leading-[1.75] text-sage-muted">
            If you would like to reach out regarding executive leadership, security governance, or professional collaboration, connect with me on LinkedIn.
          </p>
        </>
      )}

      {/* TODO: Render Professional Email, Phone, and Location here once verified details are provided by the client.
          Section: Contact - DirectChannelsCard
          Pending: Client confirmation for email, phone, and location fields in CONTACT_PAGE_CONTENT.channels.
      */}
      <dl
        className={`mt-6 space-y-5 border-t pt-6 ${
          prominent ? 'border-olive/40' : 'border-border-beige'
        }`}
      >
        {channels.email && (
          <div>
            <dt
              className={`text-[11px] font-medium tracking-[0.14em] uppercase ${
                prominent ? 'text-sage-muted' : 'text-olive'
              }`}
            >
              Professional Email
            </dt>
            <dd className="mt-1.5">
              <a
                href={`mailto:${channels.email}`}
                className={`inline-flex items-center gap-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 ${
                  prominent
                    ? 'text-ivory hover:text-gold focus-visible:outline-gold'
                    : 'text-forest hover:text-olive focus-visible:outline-olive'
                }`}
              >
                <Mail
                  className={`h-4 w-4 ${prominent ? 'text-gold' : 'text-olive'}`}
                  aria-hidden="true"
                />
                <span>{channels.email}</span>
              </a>
            </dd>
          </div>
        )}

        {channels.linkedInUrl && (
          <div>
            <dt
              className={`text-[11px] font-medium tracking-[0.14em] uppercase ${
                prominent ? 'text-sage-muted' : 'text-olive'
              }`}
            >
              LinkedIn Profile
            </dt>
            <dd className="mt-2">
              <a
                href={channels.linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  prominent
                    ? 'group inline-flex items-center gap-3 rounded-[2px] border border-gold/50 bg-olive px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-pure uppercase transition-colors duration-200 hover:border-gold hover:bg-forest-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold'
                    : 'group inline-flex items-center gap-2 text-sm font-medium text-forest transition-colors duration-200 hover:text-olive focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive'
                }
              >
                <span>{prominent ? 'Message on LinkedIn' : channels.linkedInLabel}</span>
                <ArrowUpRight
                  className={`h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                    prominent ? 'text-pure' : 'text-olive'
                  }`}
                  aria-hidden="true"
                />
              </a>
            </dd>
          </div>
        )}
      </dl>
    </div>
  )
}
