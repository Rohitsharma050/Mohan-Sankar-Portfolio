import { useEffect } from 'react'

const DEFAULT_TITLE = 'Mohan Shankar S R — CISO & Technology Executive'
const DEFAULT_DESCRIPTION =
  'Personal executive portfolio of Mohan Shankar S R covering technology leadership, information security governance, quality management, and thought leadership.'

/**
 * Updates document title and meta description cleanly for route changes.
 */
export default function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title ? `${title} | Mohan Shankar S R` : DEFAULT_TITLE

    let metaDescription = document.querySelector('meta[name="description"]')
    if (!metaDescription) {
      metaDescription = document.createElement('meta')
      metaDescription.setAttribute('name', 'description')
      document.head.appendChild(metaDescription)
    }
    metaDescription.setAttribute('content', description || DEFAULT_DESCRIPTION)
  }, [title, description])
}
