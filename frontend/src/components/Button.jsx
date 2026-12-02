import { Link } from 'react-router-dom'

const VARIANT_CLASSES = {
  primary:
    'bg-teal text-pure border border-teal hover:bg-heritage hover:border-heritage',
  secondary:
    'bg-ivory text-teal border border-teal hover:bg-sage hover:text-heritage hover:border-heritage',
  'primary-dark':
    'bg-teal text-pure border border-gold/50 hover:bg-teal-deep hover:border-gold',
  'secondary-dark':
    'bg-transparent text-ivory border border-gold/65 hover:bg-teal-deep hover:border-gold',
  subtle:
    'bg-transparent text-teal border-b border-gold/75 rounded-none px-0 py-1 hover:border-heritage hover:text-heritage',
  'subtle-dark':
    'bg-transparent text-ivory border-b border-gold/75 rounded-none px-0 py-1 hover:border-gold hover:text-gold',
}

/**
 * Reusable editorial button supporting React Router navigation, anchor links,
 * and native button actions across light and dark Heritage Executive surfaces.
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
    ? 'inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] uppercase transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal'
    : 'inline-flex items-center justify-center gap-3 rounded-[2px] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal'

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
