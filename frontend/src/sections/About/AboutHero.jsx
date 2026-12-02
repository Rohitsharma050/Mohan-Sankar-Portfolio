import { ABOUT_PAGE_CONTENT } from '../../data/portfolioContent'

/**
 * Section A — About Page Hero styled in Deep Heritage Green, Warm Ivory, and Antique Gold.
 */
export default function AboutHero() {
  const { eyebrow, name, positioning, intro, portrait } = ABOUT_PAGE_CONTENT.hero

  return (
    <section className="overflow-x-clip bg-heritage pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 sm:px-8 lg:grid-cols-[58fr_42fr] lg:gap-16 lg:px-12">
        {/* Left Column — Identity & Executive Framing */}
        <div className="animate-fade-up">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            <p className="text-xs font-semibold tracking-[0.22em] text-light-muted uppercase">
              {eyebrow}
            </p>
          </div>

          <h1 className="mt-5 font-serif text-5xl leading-[1.04] font-medium tracking-[-0.02em] text-ivory sm:text-6xl lg:text-[4.25rem]">
            {name}
          </h1>

          <p className="mt-4 font-serif text-2xl leading-[1.3] font-medium text-gold italic sm:text-[1.75rem]">
            {positioning}
          </p>

          <div className="my-7 h-px w-16 bg-teal/50" aria-hidden="true" />

          <p className="max-w-[56ch] text-base leading-[1.82] text-light-muted sm:text-[1.0625rem]">
            {intro}
          </p>
        </div>

        {/* Right Column — Approved Executive Portrait */}
        <div className="animate-fade-up-delayed relative mx-auto w-full max-w-[380px] lg:mr-0 lg:ml-auto lg:max-w-[400px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-5 -right-4 h-40 w-40 rounded-full bg-teal/35 sm:-top-6 sm:-right-6 sm:h-48 sm:w-48"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-4 -right-3 -bottom-4 left-4 border border-gold/45 sm:top-5 sm:-right-4 sm:-bottom-5 sm:left-5"
          />

          <figure className="relative z-10 border border-gold/55 bg-porcelain p-3 shadow-[0_22px_50px_-28px_rgba(18,60,58,0.5)] sm:p-3.5">
            <div className="overflow-hidden border border-border-muted bg-ivory">
              <img
                src={portrait.src}
                alt={portrait.alt}
                className="aspect-square w-full object-cover object-top"
              />
            </div>
            <figcaption className="mt-3 flex items-center justify-between border-t border-border-muted pt-2.5 text-[10.5px] font-medium tracking-[0.16em] text-heritage/80 uppercase">
              <span>{portrait.caption}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
