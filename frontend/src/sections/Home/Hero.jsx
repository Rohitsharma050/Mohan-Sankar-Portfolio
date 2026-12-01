import { ArrowDown, ArrowRight, Award, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { HERO_CONTENT } from '../../data/portfolioContent'

/**
 * Asymmetric two-column Hero section preserving the existing editorial composition
 * and serif name typography.
 */
export default function Hero() {
  const {
    eyebrow,
    name,
    designation,
    introduction,
    primaryCta,
    secondaryCta,
    portrait,
    floatingBadge,
    highlights,
  } = HERO_CONTENT

  return (
    <section className="relative overflow-x-clip bg-alabaster pt-10 pb-20 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28">
      {/* Subtle architectural vertical hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-[55%] hidden w-px bg-hairline/60 lg:block"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 sm:px-8 lg:grid-cols-[55fr_45fr] lg:gap-14 lg:px-12">
        {/* Left Column — Executive Introduction (~55% on desktop) */}
        <div className="animate-fade-up">
          {/* Eyebrow pill */}
          <div className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-hairline bg-pure/90 px-4 py-1.5 shadow-[0_1px_2px_rgba(20,29,40,0.03)]">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-bronze" aria-hidden="true" />
            <p className="text-[10.5px] font-medium tracking-[0.18em] text-bronze uppercase sm:text-[11px]">
              {eyebrow}
            </p>
          </div>

          {/* Preserved main name typography */}
          <h1 className="mt-6 font-serif text-5xl leading-[1.03] font-medium tracking-[-0.02em] text-obsidian sm:text-6xl lg:text-[4.35rem] xl:text-[4.75rem]">
            {name}
          </h1>

          {/* Intro copy */}
          <p className="mt-5 max-w-[54ch] text-base leading-[1.78] text-slate-ink sm:text-[1.0625rem]">
            {introduction}
          </p>

          {/* Designation callout bar */}
          <div className="mt-7 inline-flex max-w-full items-center gap-3 border border-hairline border-l-2 border-l-bronze bg-pure px-4 py-2.5 shadow-[0_2px_8px_-4px_rgba(20,29,40,0.06)]">
            <ShieldCheck className="h-4 w-4 shrink-0 text-bronze" aria-hidden="true" />
            <p className="text-[11px] font-semibold tracking-[0.14em] text-obsidian uppercase sm:text-xs">
              {designation}
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={primaryCta.href}
              className="inline-flex items-center gap-3 rounded-[2px] bg-obsidian px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-pure uppercase transition-colors duration-200 hover:bg-bronze focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
            >
              <span>{primaryCta.label}</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <Link
              to={secondaryCta.to}
              className="inline-flex items-center gap-3 rounded-[2px] border border-hairline bg-pure px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-obsidian uppercase transition-colors duration-200 hover:border-bronze hover:text-bronze focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
            >
              <span>{secondaryCta.label}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Bottom 3-column executive highlights */}
          <dl className="mt-11 grid grid-cols-1 gap-6 border-t border-hairline pt-7 sm:grid-cols-3 sm:gap-8">
            {highlights.map((item) => (
              <div key={item.label}>
                <dt className="font-serif text-[1.375rem] leading-tight font-medium tracking-[-0.01em] text-obsidian sm:text-2xl">
                  {item.value}
                </dt>
                <dd className="mt-1.5 text-[10.5px] font-medium tracking-[0.16em] text-slate-ink/75 uppercase">
                  {item.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right Column — Executive Portrait (~45% on desktop) */}
        <div className="animate-fade-up-delayed relative mx-auto w-full max-w-[410px] pb-4 sm:pb-6 lg:mr-0 lg:ml-auto lg:max-w-[440px]">
          {/* Subtle taupe geometric circular shape behind top-right corner */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-5 -right-4 h-44 w-44 rounded-full bg-taupe/70 sm:-top-7 sm:-right-6 sm:h-56 sm:w-56"
          />

          {/* Offset architectural hairline border behind bottom-right */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-5 -right-3 bottom-1 left-5 border border-hairline sm:top-6 sm:-right-4 sm:bottom-2 sm:left-6"
          />

          {/* Matted rectangular portrait frame */}
          <figure className="relative z-10 border border-hairline bg-pure p-3.5 pb-5 shadow-[0_24px_55px_-28px_rgba(20,29,40,0.18)] sm:p-4 sm:pb-7">
            <div className="overflow-hidden border border-hairline/70 bg-ivory">
              <img
                src={portrait.src}
                alt={portrait.alt}
                className="aspect-square w-full object-cover object-top"
              />
            </div>

            <figcaption className="mt-4 flex justify-end sm:mt-5">
              <span className="text-[10.5px] font-medium tracking-[0.18em] text-slate-ink/70 uppercase">
                {portrait.dossierLabel}
              </span>
            </figcaption>
          </figure>

          {/* Overlapping credential badge anchored bottom-left */}
          <div className="relative z-20 mt-4 flex items-start gap-3.5 border border-hairline bg-pure px-4 py-3.5 shadow-[0_16px_36px_-18px_rgba(20,29,40,0.2)] sm:absolute sm:-bottom-2 sm:-left-6 sm:mt-0 sm:max-w-[275px]">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-hairline bg-alabaster text-bronze">
              <Award className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <p className="font-serif text-[1.0625rem] leading-tight font-medium text-obsidian">
                {floatingBadge.title}
              </p>
              <p className="mt-1 text-xs leading-snug text-slate-ink/85">
                {floatingBadge.subtitle}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
