import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { NAV_ITEMS, SITE_BRAND } from '../data/portfolioContent'

/**
 * Sticky editorial top navigation bar with Deep Heritage Green MS monogram,
 * two-line executive brand, Home + page route destinations, Peacock Teal CTA,
 * and Antique Gold active underline accents.
 */
export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { pathname } = useLocation()

  const closeMenu = () => setMobileMenuOpen(false)

  const handleHomeAwareClick = (targetPath) => {
    closeMenu()
    if (targetPath === '/' && pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border-muted bg-porcelain/95 backdrop-blur-sm">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        {/* Executive Brand Lockup: MS Monogram + Name + Role */}
        <Link
          to="/"
          onClick={() => handleHomeAwareClick('/')}
          className="group flex min-w-0 items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal sm:gap-3.5"
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[2px] border border-gold/75 bg-heritage font-serif text-base font-semibold tracking-[-0.04em] text-ivory transition-colors duration-200 group-hover:border-gold sm:h-10 sm:w-10 sm:text-[1.0625rem]"
          >
            <span>M</span>
            <span className="text-gold">S</span>
          </span>

          <span className="flex min-w-0 flex-col">
            <span className="truncate font-serif text-[1.0625rem] leading-[1.1] font-semibold tracking-[-0.015em] text-heritage transition-colors duration-200 group-hover:text-teal sm:text-[1.25rem] xl:text-[1.375rem]">
              {SITE_BRAND.name}
            </span>
            <span className="mt-0.5 truncate text-[9.5px] font-medium tracking-[0.06em] text-teal uppercase sm:text-[10.5px] sm:tracking-[0.08em]">
              {SITE_BRAND.role}
            </span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden shrink-0 items-center gap-5 lg:flex xl:gap-7"
        >
          <ul className="flex items-center gap-5 xl:gap-7">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => handleHomeAwareClick(item.to)}
                  className={({ isActive }) =>
                    `relative py-1 text-[0.875rem] font-medium tracking-[0.01em] whitespace-nowrap transition-colors duration-200 after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[1.5px] after:origin-left after:bg-gold after:transition-transform after:duration-200 xl:text-[0.9375rem] ${
                      isActive
                        ? 'text-heritage after:scale-x-100'
                        : 'text-charcoal hover:text-teal after:scale-x-0 hover:after:scale-x-100'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center justify-center rounded-sm bg-teal px-4 py-2.5 text-[0.8125rem] font-medium tracking-[0.02em] whitespace-nowrap text-pure transition-colors duration-200 hover:bg-heritage focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal xl:px-5 xl:text-[0.875rem]"
          >
            Let&apos;s Connect
          </Link>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-border-muted bg-pure text-heritage transition-colors duration-200 hover:border-teal hover:text-teal lg:hidden"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile navigation panel */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile Navigation"
          className="border-t border-border-muted bg-porcelain px-6 pt-4 pb-6 sm:px-8 lg:hidden"
        >
          <ul className="flex flex-col divide-y divide-border-muted">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => handleHomeAwareClick(item.to)}
                  className={({ isActive }) =>
                    `flex items-center justify-between py-3.5 text-base font-medium transition-colors duration-200 ${
                      isActive ? 'text-teal font-semibold' : 'text-charcoal hover:text-teal'
                    }`
                  }
                >
                  <span>{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="mt-5 pt-2">
            <Link
              to="/contact"
              onClick={closeMenu}
              className="flex w-full items-center justify-center rounded-sm bg-teal px-5 py-3 text-sm font-medium tracking-[0.02em] text-pure transition-colors duration-200 hover:bg-heritage"
            >
              Let&apos;s Connect
            </Link>
          </div>
        </nav>
      )}
    </header>
  )
}
