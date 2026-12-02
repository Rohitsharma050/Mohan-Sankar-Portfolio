/**
 * Consistent editorial section heading with Antique Gold rule, serif display title,
 * and support for both light and dark Heritage Executive sections.
 */
export default function SectionHeading({
  title,
  supportingHeading,
  description,
  theme = 'light',
  className = '',
}) {
  const isDark = theme === 'dark'

  return (
    <div className={`max-w-3xl ${className}`.trim()}>
      <div className="flex items-center gap-3">
        <span className="h-px w-8 bg-gold" aria-hidden="true" />
        <p
          className={`text-xs font-semibold tracking-[0.2em] uppercase ${
            isDark ? 'text-light-muted' : 'text-teal'
          }`}
        >
          {title}
        </p>
      </div>

      <h2
        className={`mt-4 font-serif text-3xl leading-[1.14] font-medium tracking-[-0.015em] sm:text-4xl lg:text-[2.75rem] ${
          isDark ? 'text-ivory' : 'text-heritage'
        }`}
      >
        {supportingHeading}
      </h2>

      {description && (
        <p
          className={`mt-4 max-w-[58ch] text-base leading-[1.75] ${
            isDark ? 'text-light-muted' : 'text-charcoal'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  )
}
