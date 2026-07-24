import React, { useEffect, useRef } from 'react'
import './FinalBanner.css'

const FinalBanner = () => {
  const bgRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      if (!bgRef.current) return
      const el = bgRef.current.parentElement
      const rect = el.getBoundingClientRect()
      const progress = -rect.top / (rect.height + window.innerHeight)
      bgRef.current.style.transform = `translateY(${progress * 80}px)`
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section className="final-banner" aria-label="Final invitation banner">
      {/* Parallax background */}
      <div className="final-banner__bg-wrap">
        <div className="final-banner__bg" ref={bgRef}>
          <img
            src="https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&q=85&auto=format&fit=crop"
            alt="Aarav and Meera — an elegant couple portrait"
            className="final-banner__img"
          />
        </div>
        <div className="final-banner__overlay" aria-hidden="true"></div>
      </div>

      {/* Content */}
      <div className="container">
        <div className="final-banner__content reveal">
          {/* Decorative floral icon */}
          <div className="final-banner__floral" aria-hidden="true">
            <svg viewBox="0 0 60 30" xmlns="http://www.w3.org/2000/svg" width="100" opacity="0.5">
              <path d="M5,15 Q15,5 30,15 Q45,25 55,15" fill="none" stroke="white" strokeWidth="0.8"/>
              <circle cx="10" cy="12" r="3" fill="none" stroke="white" strokeWidth="0.6"/>
              <circle cx="50" cy="18" r="3" fill="none" stroke="white" strokeWidth="0.6"/>
            </svg>
          </div>

          <p className="final-banner__tagline">Together with our families,</p>
          <p className="final-banner__tagline">we invite you to celebrate</p>
          <p className="final-banner__tagline final-banner__tagline--em">the beginning of our forever.</p>

          <div className="final-banner__sep" aria-hidden="true">
            <span></span><span>◆</span><span></span>
          </div>

          <h2 className="final-banner__names">Aarav &amp; Meera</h2>

          <p className="final-banner__date">December 14th, 2026 — Coimbatore, Tamil Nadu</p>
        </div>
      </div>
    </section>
  )
}

export default FinalBanner
