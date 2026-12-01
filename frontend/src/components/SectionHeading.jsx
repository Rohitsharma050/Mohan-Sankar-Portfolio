/**
 * Consistent editorial section heading with bronze eyebrow rule, serif display title,
 * and optional concise supporting description.
 */
export default function SectionHeading({
  title,
  supportingHeading,
  description,
  className = '',
}) {
  return (
    <div className={`max-w-3xl ${className}`.trim()}>
      <div className="flex items-center gap-3">
        <span className="h-px w-8 bg-bronze" aria-hidden="true" />
        <p className="text-xs font-semibold tracking-[0.2em] text-bronze uppercase">
          {title}
        </p>
      </div>

      <h2 className="mt-4 font-serif text-3xl leading-[1.14] font-medium tracking-[-0.015em] text-obsidian sm:text-4xl lg:text-[2.75rem]">
        {supportingHeading}
      </h2>

      {description && (
        <p className="mt-4 max-w-[58ch] text-base leading-[1.75] text-slate-ink">
          {description}
        </p>
      )}
    </div>
  )
}
