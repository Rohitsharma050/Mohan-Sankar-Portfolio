import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../../components/Button'
import {
  INSIGHTS_ARTICLES,
  INSIGHTS_LANDING_CONTENT,
} from '../../data/insightsContent'

/**
 * Prominent editorial feature showcasing the lead essay alongside an abstract
 * typographic plate without fabricated photography.
 */
export default function FeaturedArticle() {
  const featured = INSIGHTS_ARTICLES.find((item) => item.featured) || INSIGHTS_ARTICLES[0]
  if (!featured) return null

  return (
    <section
      id="featured-essay"
      className="border-y border-hairline bg-ivory py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
        <div className="grid items-center gap-10 border border-hairline bg-pure p-7 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-12">
          {/* Left Column — Featured Details */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className="border border-taupe bg-alabaster px-3 py-1 text-[10.5px] font-semibold tracking-[0.16em] text-bronze uppercase">
                {INSIGHTS_LANDING_CONTENT.featuredLabel}
              </span>
              <span className="text-[11px] font-semibold tracking-[0.16em] text-slate-ink/75 uppercase">
                {featured.category}
              </span>
            </div>

            <h2 className="mt-5 font-serif text-3xl leading-[1.14] font-medium tracking-[-0.015em] text-obsidian sm:text-4xl">
              <Link
                to={featured.path}
                className="transition-colors duration-200 hover:text-bronze"
              >
                {featured.title}
              </Link>
            </h2>

            <p className="mt-4 max-w-[58ch] text-base leading-[1.8] text-slate-ink">
              {featured.excerpt}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs tracking-[0.06em] text-slate-ink/75">
              <span className="font-medium text-obsidian">{featured.author}</span>
              <span aria-hidden="true">&bull;</span>
              <span>{featured.readingTime}</span>
            </div>

            <div className="mt-8">
              <Button to={featured.path} variant="primary" className="group">
                <span>Read Article</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Button>
            </div>
          </div>

          {/* Right Column — Abstract Typographic Treatment */}
          <aside className="relative lg:col-span-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-4 -right-4 h-32 w-32 rounded-full bg-taupe/50"
            />
            <div className="relative border border-hairline border-t-2 border-t-bronze bg-ivory p-7 sm:p-9">
              <div className="flex items-center justify-between border-b border-hairline pb-4">
                <span className="font-serif text-2xl font-medium text-bronze">
                  {featured.id}
                </span>
                <span className="text-[10.5px] font-semibold tracking-[0.16em] text-bronze/85 uppercase">
                  {featured.readingTime}
                </span>
              </div>

              <blockquote className="mt-6 font-serif text-2xl leading-[1.45] font-medium text-obsidian italic sm:text-[1.625rem]">
                &ldquo;{featured.pullQuote}&rdquo;
              </blockquote>

              <div className="mt-6 flex items-center gap-3 border-t border-hairline pt-4">
                <span className="h-px w-6 bg-bronze/60" aria-hidden="true" />
                <span className="text-[11px] font-medium tracking-[0.14em] text-bronze uppercase">
                  {featured.author}
                </span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
