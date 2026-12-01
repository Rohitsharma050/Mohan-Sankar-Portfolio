import CoreExpertiseOverview from '../sections/Expertise/CoreExpertiseOverview'
import DetailedExpertise from '../sections/Expertise/DetailedExpertise'
import DomainExperience from '../sections/Expertise/DomainExperience'
import ExpertiseCTA from '../sections/Expertise/ExpertiseCTA'
import ExpertiseHero from '../sections/Expertise/ExpertiseHero'
import FrameworksSection from '../sections/Expertise/FrameworksSection'
import LeadershipImpact from '../sections/Expertise/LeadershipImpact'

export default function Expertise() {
  return (
    <>
      <ExpertiseHero />
      <CoreExpertiseOverview />
      <DetailedExpertise />
      <FrameworksSection />
      <DomainExperience />
      <LeadershipImpact />
      <ExpertiseCTA />
    </>
  )
}
