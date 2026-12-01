import { EXPERIENCE_PAGE_CONTENT } from '../../data/portfolioContent'

/**
 * Editorial Experience Page Hero introducing career progression across
 * technology delivery, quality management, product security, and CISO governance.
 */
export default function ExperienceHero() {
  const { eyebrow, heading, intro } = EXPERIENCE_PAGE_CONTENT.hero

  return (
    <section className="overflow-x-clip bg-alabaster pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
        <div className="animate-fade-up max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-bronze" aria-hidden="true" />
            <p className="text-xs font-semibold tracking-[0.22em] text-bronze uppercase">
              {eyebrow}
            </p>
          </div>

          <h1 className="mt-5 font-serif text-4xl leading-[1.08] font-medium tracking-[-0.02em] text-obsidian sm:text-5xl lg:text-[3.75rem]">
            {heading}
          </h1>

          <div className="my-7 h-px w-16 bg-hairline" aria-hidden="true" />

          <p className="max-w-[58ch] text-base leading-[1.82] text-slate-ink sm:text-[1.0625rem]">
            {intro}
          </p>
        </div>
      </div>
    </section>
  )
}
