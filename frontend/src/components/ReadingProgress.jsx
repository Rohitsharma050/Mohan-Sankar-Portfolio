import { useEffect, useState } from 'react'

/**
 * Subtle Peacock Teal reading progress indicator fixed directly beneath the sticky Navbar.
 */
export default function ReadingProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight
      if (docHeight <= 0) {
        setProgress(0)
        return
      }
      const ratio = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100))
      setProgress(ratio)
    }

    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress, { passive: true })

    return () => {
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="sticky top-20 z-40 h-[2px] w-full bg-border-muted/85"
    >
      <div
        className="h-full bg-teal transition-[width] duration-150 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  )
}
