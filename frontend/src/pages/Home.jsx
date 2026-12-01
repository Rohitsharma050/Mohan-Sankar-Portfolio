import AboutPreview from '../sections/Home/AboutPreview'
import CareerHighlights from '../sections/Home/CareerHighlights'
import ContactCTA from '../sections/Home/ContactCTA'
import ExpertisePreview from '../sections/Home/ExpertisePreview'
import FeaturedInsights from '../sections/Home/FeaturedInsights'
import Hero from '../sections/Home/Hero'

export default function Home() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <CareerHighlights />
      <ExpertisePreview />
      <FeaturedInsights />
      <ContactCTA />
    </>
  )
}
