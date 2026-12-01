import { CONTACT_PAGE_CONTENT } from '../data/portfolioContent'
import usePageMeta from '../hooks/usePageMeta'
import ContactClosingCTA from '../sections/Contact/ContactClosingCTA'
import ContactHero from '../sections/Contact/ContactHero'
import ContactWorkspace from '../sections/Contact/ContactWorkspace'

export default function Contact() {
  usePageMeta('Contact', CONTACT_PAGE_CONTENT.hero.intro)

  return (
    <>
      <ContactHero />
      <ContactWorkspace />
      <ContactClosingCTA />
    </>
  )
}
