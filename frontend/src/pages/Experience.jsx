import CareerImpact from '../sections/Experience/CareerImpact'
import CareerTimeline from '../sections/Experience/CareerTimeline'
import ConcurrentEngagements from '../sections/Experience/ConcurrentEngagements'
import ExperienceCTA from '../sections/Experience/ExperienceCTA'
import ExperienceHero from '../sections/Experience/ExperienceHero'

export default function Experience() {
  return (
    <>
      <ExperienceHero />
      <CareerTimeline />
      <ConcurrentEngagements />
      <CareerImpact />
      <ExperienceCTA />
    </>
  )
}

