import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../../components/Button'
import SectionHeading from '../../components/SectionHeading'
import { INSIGHTS_ARTICLES } from '../../data/insightsContent'
import { FEATURED_INSIGHTS_CONTENT } from '../../data/portfolioContent'

/**
 * Home page thought leadership preview wired directly to the actual Insights articles.
 */
export default function FeaturedInsights() {
  const { eyebrow, heading, description, cta } = FEATURED_INSIGHTS_CONTENT

  return (
    <section
      id="featured-insights"
      className="bg-alabaster py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            title={eyebrow}
            supportingHeading={heading}
            description={description}
          />

          <div className="shrink-0">
            <Button to={cta.to} variant="secondary" className="group">
              <span>{cta.label}</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Button>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3 lg:mt-14 lg:gap-8">
          {INSIGHTS_ARTICLES.map((article) => (
            <article
              key={article.slug}
              className="flex flex-col justify-between border border-hairline border-t-2 border-t-taupe bg-pure p-7 transition-colors duration-200 hover:border-t-bronze"
            >
              <div>
                <p className="text-[11px] font-semibold tracking-[0.15em] text-bronze uppercase">
                  {article.category}
                </p>

                <h3 className="mt-4 font-serif text-[1.375rem] leading-[1.3] font-medium text-obsidian">
                  <Link
                    to={article.path}
                    className="transition-colors duration-200 hover:text-bronze"
                  >
                    {article.title}
                  </Link>
                </h3>

                <p className="mt-3 text-sm leading-[1.75] text-slate-ink">
                  {article.excerpt}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-hairline pt-4">
                <span className="text-[11px] font-medium tracking-[0.12em] text-slate-ink/70 uppercase">
                  {article.readingTime}
                </span>

                <Link
                  to={article.path}
                  className="group inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-obsidian uppercase transition-colors duration-200 hover:text-bronze"
                >
                  <span>Read Article</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
