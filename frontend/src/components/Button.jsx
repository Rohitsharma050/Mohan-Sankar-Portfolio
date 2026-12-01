import { Link } from 'react-router-dom'

const VARIANT_CLASSES = {
  primary:
    'bg-obsidian text-pure border border-obsidian hover:bg-bronze hover:border-bronze',
  secondary:
    'bg-pure text-obsidian border border-hairline hover:border-bronze hover:text-bronze',
  subtle:
    'bg-transparent text-obsidian border-b border-bronze/50 rounded-none px-0 py-1 hover:border-bronze hover:text-bronze',
}

/**
 * Reusable editorial button supporting React Router navigation, anchor links,
 * and native button actions with restrained transitions.
 */
export default function Button({
  to,
  href,
  type = 'button',
  variant = 'primary',
  className = '',
  children,
  ...props
}) {
  const baseClasses =
    variant === 'subtle'
      ? 'inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] uppercase transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze'
      : 'inline-flex items-center justify-center gap-3 rounded-[2px] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze'

  const combinedClasses = `${baseClasses} ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary} ${className}`.trim()

  if (to) {
    return (
      <Link to={to} className={combinedClasses} {...props}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={combinedClasses} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={combinedClasses} {...props}>
      {children}
    </button>
  )
}
