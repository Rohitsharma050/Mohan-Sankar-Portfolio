import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { NAV_ITEMS, SITE_BRAND } from '../data/portfolioContent'

/**
 * Reusable editorial footer with executive positioning, route navigation,
 * Contact CTA link, and dynamic copyright year.
 */
export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-hairline bg-ivory text-slate-ink">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Brand & Positioning */}
          <div className="lg:col-span-6">
            <Link
              to="/"
              className="font-serif text-[1.75rem] font-semibold tracking-[-0.015em] text-obsidian transition-colors duration-200 hover:text-bronze"
            >
              {SITE_BRAND.fullName}
            </Link>

            <p className="mt-4 max-w-[46ch] text-sm leading-[1.8] text-slate-ink sm:text-[0.9375rem]">
              {SITE_BRAND.positioning}
            </p>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-bronze uppercase">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm font-medium text-slate-ink transition-colors duration-200 hover:text-bronze"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Correspondence Route */}
          <div className="lg:col-span-3">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-bronze uppercase">
              Correspondence
            </p>
            <p className="mt-4 text-sm leading-[1.7] text-slate-ink">
              Reach out to discuss executive leadership, governance advisory, or professional collaboration.
            </p>
            <Link
              to="/contact"
              className="group mt-5 inline-flex items-center gap-2.5 border-b border-bronze/50 pb-1 text-xs font-semibold tracking-[0.14em] text-obsidian uppercase transition-colors duration-200 hover:border-bronze hover:text-bronze"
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
        <div className="mt-14 flex flex-col gap-3 border-t border-hairline pt-7 text-xs tracking-[0.04em] text-slate-ink/75 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} {SITE_BRAND.fullName}. All rights reserved.
          </p>
          <p className="text-[11px] tracking-[0.12em] text-bronze/85 uppercase">
            Technology Leadership &bull; Information Security
          </p>
        </div>
      </div>
    </footer>
  )
}
