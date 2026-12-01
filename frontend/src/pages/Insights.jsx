import { INSIGHTS_LANDING_CONTENT } from '../data/insightsContent'
import usePageMeta from '../hooks/usePageMeta'
import AllArticles from '../sections/Insights/AllArticles'
import FeaturedArticle from '../sections/Insights/FeaturedArticle'
import InsightsHero from '../sections/Insights/InsightsHero'

export default function Insights() {
  usePageMeta('Insights & Thought Leadership', INSIGHTS_LANDING_CONTENT.intro)

  return (
    <>
      <InsightsHero />
      <FeaturedArticle />
      <AllArticles />
    </>
  )
}
