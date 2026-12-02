import { Link } from 'react-router-dom'

const VARIANT_CLASSES = {
  primary:
    'bg-olive text-pure border border-olive hover:bg-forest hover:border-forest',
  secondary:
    'bg-ivory text-olive border border-olive hover:bg-sage hover:text-forest hover:border-forest',
  'primary-dark':
    'bg-olive text-pure border border-gold/45 hover:bg-forest-deep hover:border-gold',
  'secondary-dark':
    'bg-transparent text-ivory border border-gold/60 hover:bg-forest-deep hover:border-gold',
  subtle:
    'bg-transparent text-olive border-b border-gold/70 rounded-none px-0 py-1 hover:border-forest hover:text-forest',
  'subtle-dark':
    'bg-transparent text-ivory border-b border-gold/70 rounded-none px-0 py-1 hover:border-gold hover:text-gold',
}

/**
 * Reusable editorial button supporting React Router navigation, anchor links,
 * and native button actions across light and dark Olive Heritage bands.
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
  const isSubtle = variant === 'subtle' || variant === 'subtle-dark'
  const baseClasses = isSubtle
    ? 'inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] uppercase transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive'
    : 'inline-flex items-center justify-center gap-3 rounded-[2px] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive'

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
