import AboutCTA from '../sections/About/AboutCTA'
import AboutHero from '../sections/About/AboutHero'
import CertificationsSection from '../sections/About/CertificationsSection'
import EducationSection from '../sections/About/EducationSection'
import LeadershipPhilosophy from '../sections/About/LeadershipPhilosophy'
import ProfessionalFocus from '../sections/About/ProfessionalFocus'
import ProfessionalStory from '../sections/About/ProfessionalStory'

export default function About() {
  return (
    <>
      <AboutHero />
      <ProfessionalStory />
      <LeadershipPhilosophy />
      <ProfessionalFocus />
      <EducationSection />
      <CertificationsSection />
      <AboutCTA />
    </>
  )
}
