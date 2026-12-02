import { useState } from 'react'
import { ArrowLeft, ArrowRight, Check, Link2 } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import Button from '../components/Button'
import ReadingProgress from '../components/ReadingProgress'
import {
  getArticleBySlug,
  INSIGHTS_ARTICLES,
} from '../data/insightsContent'
import usePageMeta from '../hooks/usePageMeta'
import NotFound from './NotFound'

/**
 * Editorial digital-magazine article reader page styled in Warm Ivory,
 * Soft Porcelain, Deep Heritage Green titles, Peacock Teal links, and Antique Gold accents.
 */
export default function ArticleDetail() {
  const { slug } = useParams()
  const article = getArticleBySlug(slug)
  const [copied, setCopied] = useState(false)

  usePageMeta(
    article ? article.title : 'Article Not Found',
    article ? article.subtitle : undefined,
  )

  if (!article) {
    return <NotFound />
  }

  const currentIndex = INSIGHTS_ARTICLES.findIndex(
    (item) => item.slug === article.slug,
  )
  const previousArticle =
    currentIndex > 0 ? INSIGHTS_ARTICLES[currentIndex - 1] : null
  const nextArticle =
    currentIndex >= 0 && currentIndex < INSIGHTS_ARTICLES.length - 1
      ? INSIGHTS_ARTICLES[currentIndex + 1]
      : null

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  return (
    <>
      <ReadingProgress />

      {/* Article Header */}
      <header className="bg-ivory pt-10 pb-12 sm:pt-14 sm:pb-16">
        <div className="mx-auto max-w-4xl px-6 sm:px-8 lg:px-12">
          <Link
            to="/insights"
            className="group inline-flex items-center gap-2 text-xs font-semibold tracking-[0.15em] text-teal uppercase transition-colors duration-200 hover:text-heritage"
          >
            <ArrowLeft
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1"
              aria-hidden="true"
            />
            <span>Back to Insights</span>
          </Link>

          {/* TODO: Display official publication date in article header once provided by the client.
              Section: Insights - ArticleDetail
              Pending: Official publication dates and final editorial approval status.
              Removed temporary status label from UI: article.status
          */}
          <p className="mt-8 text-xs font-semibold tracking-[0.18em] text-teal uppercase">
            {article.category}
          </p>

          <h1 className="mt-4 font-serif text-3xl leading-[1.12] font-medium tracking-[-0.02em] text-heritage sm:text-5xl lg:text-[3.35rem]">
            {article.title}
          </h1>

          <p className="mt-5 max-w-[60ch] font-serif text-xl leading-[1.45] text-charcoal italic sm:text-2xl">
            {article.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-gold/45 py-4 text-xs tracking-[0.06em] text-charcoal/85">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-semibold text-heritage">{article.author}</span>
              <span aria-hidden="true">&bull;</span>
              <span className="text-teal">{article.readingTime}</span>
            </div>

            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-2 border border-border-muted bg-pure px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.12em] text-heritage uppercase transition-colors duration-200 hover:border-teal hover:text-teal"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                  <span>Link Copied</span>
                </>
              ) : (
                <>
                  <Link2 className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                  <span>Copy Link</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Article Body */}
      <section className="border-b border-border-muted bg-porcelain py-14 sm:py-20">
        <article className="mx-auto max-w-4xl px-6 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-[66ch] space-y-6 sm:space-y-7">
            {article.paragraphs.map((paragraph, index) => {
              const isHighlighted =
                article.highlightParagraphIndexes?.includes(index)

              if (isHighlighted) {
                return (
                  <p
                    key={index}
                    className="my-2 border-l-2 border-gold py-1 pl-5 font-serif text-[1.375rem] leading-[1.52] font-medium text-heritage sm:pl-6 sm:text-[1.5625rem]"
                  >
                    {paragraph}
                  </p>
                )
              }

              return (
                <p
                  key={index}
                  className="text-[1.0625rem] leading-[1.88] text-charcoal sm:text-[1.125rem]"
                >
                  {paragraph}
                </p>
              )
            })}
          </div>
        </article>
      </section>

      {/* Previous / Next Article Navigation & Contact CTA */}
      <section className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-6 sm:px-8 lg:px-12">
          <nav
            aria-label="Article Navigation"
            className="grid gap-6 md:grid-cols-2"
          >
            <div className="border border-border-muted bg-pure p-6">
              {previousArticle ? (
                <Link to={previousArticle.path} className="group block">
                  <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] text-teal uppercase">
                    <ArrowLeft
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1"
                      aria-hidden="true"
                    />
                    <span>Previous Essay</span>
                  </span>
                  <p className="mt-2.5 font-serif text-xl leading-snug font-medium text-heritage transition-colors duration-200 group-hover:text-teal">
                    {previousArticle.title}
                  </p>
                </Link>
              ) : (
                <Link to="/insights" className="group block">
                  <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] text-teal uppercase">
                    <ArrowLeft
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1"
                      aria-hidden="true"
                    />
                    <span>Insights Index</span>
                  </span>
                  <p className="mt-2.5 font-serif text-xl leading-snug font-medium text-heritage transition-colors duration-200 group-hover:text-teal">
                    Return to All Perspectives
                  </p>
                </Link>
              )}
            </div>

            <div className="border border-border-muted bg-pure p-6 md:text-right">
              {nextArticle ? (
                <Link to={nextArticle.path} className="group block">
                  <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] text-teal uppercase md:justify-end">
                    <span>Next Essay</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                  <p className="mt-2.5 font-serif text-xl leading-snug font-medium text-heritage transition-colors duration-200 group-hover:text-teal">
                    {nextArticle.title}
                  </p>
                </Link>
              ) : (
                <Link to="/insights" className="group block">
                  <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] text-teal uppercase md:justify-end">
                    <span>Insights Index</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                  <p className="mt-2.5 font-serif text-xl leading-snug font-medium text-heritage transition-colors duration-200 group-hover:text-teal">
                    Return to All Perspectives
                  </p>
                </Link>
              )}
            </div>
          </nav>

          {/* Closing Contact CTA */}
          <div className="mt-10 flex flex-col justify-between gap-6 border border-gold/45 border-l-2 border-l-gold bg-heritage p-8 sm:flex-row sm:items-center sm:p-10">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-[0.2em] text-light-muted uppercase">
                Executive Dialogue
              </p>
              <h2 className="mt-2 font-serif text-2xl leading-snug font-medium text-ivory sm:text-3xl">
                Let&apos;s Start a Meaningful Conversation.
              </h2>
              <p className="mt-2 text-sm leading-[1.7] text-light-muted">
                If these reflections resonate with your organization&apos;s leadership, security, or quality priorities, I welcome the opportunity to connect.
              </p>
            </div>

            <div className="shrink-0">
              <Button to="/contact" variant="primary-dark" className="group">
                <span>Let&apos;s Connect</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
