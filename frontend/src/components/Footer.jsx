import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { NAV_ITEMS, SITE_BRAND } from '../data/portfolioContent'

/**
 * Reusable Deep Teal footer with executive positioning, route navigation,
 * Contact CTA link, Antique Gold dividers, and dynamic copyright year.
 */
export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-gold/45 bg-teal-deep text-light-muted">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Brand & Positioning */}
          <div className="lg:col-span-6">
            <Link
              to="/"
              className="font-serif text-[1.75rem] font-semibold tracking-[-0.015em] text-ivory transition-colors duration-200 hover:text-gold"
            >
              {SITE_BRAND.fullName}
            </Link>

            <p className="mt-4 max-w-[46ch] text-sm leading-[1.8] text-light-muted sm:text-[0.9375rem]">
              {SITE_BRAND.positioning}
            </p>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3">
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-ivory uppercase">
              <span className="h-px w-4 bg-gold" aria-hidden="true" />
              <span>Navigation</span>
            </p>
            <ul className="mt-4 space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm font-medium text-light-muted transition-colors duration-200 hover:text-ivory"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Correspondence Route */}
          <div className="lg:col-span-3">
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-ivory uppercase">
              <span className="h-px w-4 bg-gold" aria-hidden="true" />
              <span>Correspondence</span>
            </p>
            <p className="mt-4 text-sm leading-[1.7] text-light-muted">
              Reach out to discuss executive leadership, governance advisory, or professional collaboration.
            </p>
            <Link
              to="/contact"
              className="group mt-5 inline-flex items-center gap-2.5 border-b border-gold/75 pb-1 text-xs font-semibold tracking-[0.14em] text-ivory uppercase transition-colors duration-200 hover:border-ivory hover:text-gold"
            >
              <span>Contact Page</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 flex flex-col gap-3 border-t border-teal/40 pt-7 text-xs tracking-[0.04em] text-light-muted/90 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} {SITE_BRAND.fullName}. All rights reserved.
          </p>
          <p className="inline-flex items-center gap-2 text-[11px] tracking-[0.12em] text-light-muted uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
            <span>Technology Leadership &bull; Information Security</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
