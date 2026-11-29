import { useReducedMotion } from 'motion/react'
import { useRef, useState } from 'react'

type HeroVideoProps = {
  className?: string
}

const POSTER = '/media/hero-poster.webp'

/**
 * The owner's bottle film: silent, looping, plays inline (needed inside Instagram's in-app browser).
 * The file plays forward then backward, so the loop has no jump.
 * Under prefers-reduced-motion only the still poster is shown.
 * A pause button is required for any looping motion longer than 5 seconds (WCAG 2.2.2).
 */
export function HeroVideo({ className = '' }: HeroVideoProps) {
  const reduceMotion = useReducedMotion()
  const videoRef = useRef<HTMLVideoElement>(null)
  const [paused, setPaused] = useState(false)

  if (reduceMotion) {
    return <img src={POSTER} alt="" aria-hidden="true" className={`size-full object-cover ${className}`} />
  }

  function toggle() {
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      void video.play()
      setPaused(false)
    } else {
      video.pause()
      setPaused(true)
    }
  }

  return (
    <>
      <video
        ref={videoRef}
        className={`size-full object-cover ${className}`}
        poster={POSTER}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      >
        <source src="/media/hero.webm" type="video/webm" />
        <source src="/media/hero.mp4" type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={toggle}
        aria-label={paused ? 'پخش ویدیو' : 'توقف ویدیو'}
        className="absolute end-3 bottom-3 inline-flex size-11 items-center justify-center rounded-full bg-champagne/70 text-espresso backdrop-blur-sm transition-colors duration-300 hover:bg-champagne md:end-5 md:bottom-5"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          {paused ? <path d="M8 5v14l11-7z" /> : <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />}
        </svg>
      </button>
    </>
  )
}
