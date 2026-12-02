import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../../components/Button'
import SectionHeading from '../../components/SectionHeading'
import { INSIGHTS_ARTICLES } from '../../data/insightsContent'
import { FEATURED_INSIGHTS_CONTENT } from '../../data/portfolioContent'

/**
 * Dark Deep Heritage Green band presenting real Insights articles on Soft Porcelain plates.
 */
export default function FeaturedInsights() {
  const { eyebrow, heading, description, cta } = FEATURED_INSIGHTS_CONTENT

  return (
    <section
      id="featured-insights"
      className="bg-heritage py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            theme="dark"
            title={eyebrow}
            supportingHeading={heading}
            description={description}
          />

          <div className="shrink-0">
            <Button to={cta.to} variant="secondary-dark" className="group">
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
              className="flex flex-col justify-between border border-border-muted border-t-2 border-t-gold bg-porcelain p-7 transition-colors duration-200 hover:bg-pure"
            >
              <div>
                <p className="text-[11px] font-semibold tracking-[0.15em] text-teal uppercase">
                  {article.category}
                </p>

                <h3 className="mt-4 font-serif text-[1.375rem] leading-[1.3] font-medium text-heritage">
                  <Link
                    to={article.path}
                    className="transition-colors duration-200 hover:text-teal"
                  >
                    {article.title}
                  </Link>
                </h3>

                <p className="mt-3 text-sm leading-[1.75] text-charcoal">
                  {article.excerpt}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-border-muted pt-4">
                <span className="text-[11px] font-medium tracking-[0.12em] text-charcoal/75 uppercase">
                  {article.readingTime}
                </span>

                <Link
                  to={article.path}
                  className="group inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-teal uppercase transition-colors duration-200 hover:text-heritage"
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
