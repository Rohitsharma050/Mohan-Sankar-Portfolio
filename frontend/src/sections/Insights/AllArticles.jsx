import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeading from '../../components/SectionHeading'
import {
  INSIGHTS_ARTICLES,
  INSIGHTS_LANDING_CONTENT,
} from '../../data/insightsContent'

/**
 * Editorial index on Warm Ivory listing all three articles with Deep Heritage Green
 * titles, Peacock Teal categories/links, and Antique Gold border accents.
 */
export default function AllArticles() {
  const [leadArticle, ...otherArticles] = INSIGHTS_ARTICLES

  return (
    <section id="all-articles" className="bg-ivory py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
        <SectionHeading
          title={INSIGHTS_LANDING_CONTENT.allArticlesHeading}
          supportingHeading="Essays & Reflections"
          description={INSIGHTS_LANDING_CONTENT.allArticlesSubheading}
        />

        {/* TODO: Display verified publication dates once approved by the client.
            Section: Insights - AllArticles
            Pending: Official publication dates and final approval status for Articles 01–03.
            Removed temporary internal labels from UI: 'Submitted Essay (Topic Pending Confirmation)' and 'Draft Essay'.
        */}

        {/* Lead Article Row */}
        {leadArticle && (
          <article className="mt-12 border border-border-muted border-l-2 border-l-gold bg-pure p-7 transition-colors duration-200 hover:border-teal/55 sm:p-9 lg:mt-14">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-center lg:gap-10">
              <div className="lg:col-span-9">
                <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold tracking-[0.15em] uppercase">
                  <span className="text-teal">{leadArticle.category}</span>
                  <span className="text-border-muted" aria-hidden="true">|</span>
                  <span className="text-charcoal/75">{leadArticle.readingTime}</span>
                </div>

                <h3 className="mt-3 font-serif text-2xl leading-snug font-medium text-heritage sm:text-[1.875rem]">
                  <Link
                    to={leadArticle.path}
                    className="transition-colors duration-200 hover:text-teal"
                  >
                    {leadArticle.title}
                  </Link>
                </h3>

                <p className="mt-3 max-w-[64ch] text-[0.9375rem] leading-[1.75] text-charcoal">
                  {leadArticle.excerpt}
                </p>
              </div>

              <div className="flex items-center lg:col-span-3 lg:justify-end">
                <Link
                  to={leadArticle.path}
                  className="group inline-flex items-center gap-2.5 border-b border-gold/75 pb-1 text-xs font-semibold tracking-[0.14em] text-teal uppercase transition-colors duration-200 hover:border-heritage hover:text-heritage"
                >
                  <span>Read Article</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </article>
        )}

        {/* Remaining Articles Two-Column Editorial Grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:gap-8">
          {otherArticles.map((article) => (
            <article
              key={article.slug}
              className="flex flex-col justify-between border border-border-muted border-t-2 border-t-gold bg-pure p-7 transition-colors duration-200 hover:border-teal/55 sm:p-8"
            >
              <div>
                <p className="text-[11px] font-semibold tracking-[0.15em] text-teal uppercase">
                  {article.category}
                </p>

                <h3 className="mt-4 font-serif text-2xl leading-[1.28] font-medium text-heritage">
                  <Link
                    to={article.path}
                    className="transition-colors duration-200 hover:text-teal"
                  >
                    {article.title}
                  </Link>
                </h3>

                <p className="mt-3 text-[0.9375rem] leading-[1.75] text-charcoal">
                  {article.excerpt}
                </p>
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-border-muted pt-4">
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
