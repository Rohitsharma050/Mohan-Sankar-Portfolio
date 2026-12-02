import { useState } from 'react'
import { INSIGHTS_LANDING_CONTENT } from '../../data/insightsContent'

/**
 * Two-column editorial hero for Insights on Warm Ivory with Deep Heritage Green
 * heading, Peacock Teal eyebrow, and Antique Gold frame accents.
 */
export default function InsightsHero() {
  const { eyebrow, heading, intro, editorialImage } = INSIGHTS_LANDING_CONTENT
  const [imageAvailable, setImageAvailable] = useState(true)

  return (
    <section className="overflow-x-clip bg-ivory pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
      <div
        className={`mx-auto max-w-6xl px-6 sm:px-8 lg:px-12 ${
          imageAvailable
            ? 'grid items-center gap-12 lg:grid-cols-[58fr_42fr] lg:gap-16'
            : ''
        }`}
      >
        {/* Left Column — Heading & Introduction */}
        <div className={`animate-fade-up ${imageAvailable ? '' : 'max-w-3xl'}`}>
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            <p className="text-xs font-semibold tracking-[0.22em] text-teal uppercase">
              {eyebrow}
            </p>
          </div>

          <h1 className="mt-5 font-serif text-4xl leading-[1.08] font-medium tracking-[-0.02em] text-heritage sm:text-5xl lg:text-[3.75rem]">
            {heading}
          </h1>

          <div className="my-7 h-px w-16 bg-gold/65" aria-hidden="true" />

          <p className="max-w-[56ch] text-base leading-[1.82] text-charcoal sm:text-[1.0625rem]">
            {intro}
          </p>
        </div>

        {/* Right Column — Editorial Image */}
        {imageAvailable && (
          <div className="animate-fade-up-delayed relative mx-auto w-full max-w-[380px] lg:mr-0 lg:ml-auto lg:max-w-[400px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-5 -right-4 h-36 w-36 rounded-full bg-sage sm:-top-6 sm:-right-5 sm:h-44 sm:w-44"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-4 -right-3 -bottom-4 left-4 border border-gold/55 sm:top-5 sm:-right-4 sm:-bottom-5 sm:left-5"
            />

            <figure className="relative z-10 border border-border-muted bg-pure p-3 shadow-[0_22px_50px_-28px_rgba(18,60,58,0.18)] sm:p-3.5">
              <div className="overflow-hidden border border-border-muted bg-porcelain">
                <img
                  src={editorialImage.src}
                  alt={editorialImage.alt}
                  onError={() => setImageAvailable(false)}
                  className="aspect-square w-full object-cover object-top"
                />
              </div>

              <figcaption className="mt-3 flex items-center justify-between border-t border-border-muted pt-2.5 text-[10.5px] font-medium tracking-[0.16em] text-teal uppercase">
                <span>{editorialImage.caption}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
              </figcaption>
            </figure>
          </div>
        )}

        {/* TODO: If insights-editorial.jpg is ever replaced or missing, ensure the replacement asset resides at frontend/public/images/insights-editorial.jpg.
            Section: Insights - InsightsHero
            Removed temporary fallback UI: 'Editorial Visual Pending — Place supplied image asset at frontend/public/images/insights-editorial.jpg'
        */}
      </div>
    </section>
  )
}
