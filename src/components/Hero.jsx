import React, { useEffect, useRef } from 'react'
import { FiChevronDown } from 'react-icons/fi'
import './Hero.css'

const Hero = () => {
  const bgRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      if (bgRef.current) {
        const y = window.scrollY * 0.35
        bgRef.current.style.transform = `scale(1.08) translateY(${y}px)`
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollDown = () => {
    const story = document.getElementById('our-story')
    if (story) story.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="hero" aria-label="Wedding hero banner">
      {/* Background Image with Parallax */}
      <div className="hero__bg" ref={bgRef}>
        <img
          src="https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&q=85&auto=format&fit=crop"
          alt="Aarav and Meera — romantic couple at sunset in a garden"
          className="hero__bg-img"
        />
      </div>

      {/* Overlay */}
      <div className="hero__overlay" aria-hidden="true"></div>

      {/* Content */}
      <div className="hero__content">
        {/* Top decorative line */}
        <div className="hero__deco-line hero__deco-line--top" aria-hidden="true"></div>

        <p className="hero__label">We Are Getting Married</p>

        <h1 className="hero__title">
          <span className="hero__title-name">Aarav</span>
          <span className="hero__title-amp">&amp;</span>
          <span className="hero__title-name">Meera</span>
        </h1>

        <div className="hero__separator" aria-hidden="true">
          <span></span><span className="hero__sep-diamond">◆</span><span></span>
        </div>

        <p className="hero__save">Save the Date</p>

        <p className="hero__date">December 14th, 2026</p>

        <p className="hero__location">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          Coimbatore, Tamil Nadu
        </p>

        {/* Bottom decorative line */}
        <div className="hero__deco-line hero__deco-line--bottom" aria-hidden="true"></div>
      </div>

      {/* Scroll indicator */}
      <button className="hero__scroll-btn" onClick={scrollDown} aria-label="Scroll down to Our Story">
        <span className="hero__scroll-text">Scroll</span>
        <FiChevronDown className="hero__scroll-icon" aria-hidden="true" />
      </button>
    </section>
  )
}

export default Hero
