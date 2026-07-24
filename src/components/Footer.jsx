import React, { useState, useEffect } from 'react'
import {
  FiInstagram, FiFacebook, FiTwitter,
  FiYoutube, FiArrowUp
} from 'react-icons/fi'
import './Footer.css'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Our Story', href: '#our-story' },
  { label: 'Events', href: '#events' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Schedule', href: '#schedule' },
  { label: 'RSVP', href: '#rsvp' },
  { label: 'Contact', href: '#contact' },
]

const socials = [
  { icon: <FiInstagram />, label: 'Instagram', href: '#' },
  { icon: <FiFacebook />, label: 'Facebook', href: '#' },
  { icon: <FiTwitter />, label: 'Twitter / X', href: '#' },
  { icon: <FiYoutube />, label: 'YouTube', href: '#' },
]

const Footer = () => {
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => setShowTop(window.scrollY > 500)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleNavClick = (e, href) => {
    e.preventDefault()
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="footer" role="contentinfo">
      {/* Botanical decoration */}
      <svg className="footer__botanical" aria-hidden="true" viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg">
        <path d="M0,100 Q75,30 150,100 Q225,170 300,100" fill="none" stroke="#C48E72" strokeWidth="0.7"/>
        <path d="M0,120 Q75,50 150,120 Q225,190 300,120" fill="none" stroke="#C48E72" strokeWidth="0.4"/>
      </svg>

      <div className="container">
        {/* Top Row */}
        <div className="footer__top">
          {/* Monogram */}
          <div className="footer__brand">
            <div className="footer__monogram" aria-label="A and M monogram">
              <span>A</span>
              <span className="footer__monogram-amp">&amp;</span>
              <span>M</span>
            </div>
            <h2 className="footer__couple">Aarav &amp; Meera</h2>
            <p className="footer__wedding-date">December 14th, 2026</p>
            <p className="footer__location">Coimbatore, Tamil Nadu</p>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer navigation">
            <h3 className="footer__nav-title">Quick Links</h3>
            <ul className="footer__nav-list" role="list">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="footer__nav-link"
                    onClick={(e) => handleNavClick(e, link.href)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Socials */}
          <div className="footer__social-wrap">
            <h3 className="footer__nav-title">Follow Our Journey</h3>
            <div className="footer__socials" aria-label="Social media links">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="footer__social-icon"
                  aria-label={s.label}
                >
                  {s.icon}
                </a>
              ))}
            </div>
            <p className="footer__social-note">
              Share your photos with us using<br />
              <span className="footer__hashtag">#AaravMeera2026</span>
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="footer__divider" aria-hidden="true">
          <span></span>
          <svg viewBox="0 0 20 20" width="14" height="14" aria-hidden="true">
            <path d="M10 3C7 8 3 10 1 11c2 1 6 3 9 9 3-6 7-8 9-9-2-1-6-3-9-9z" fill="#C48E72" opacity="0.5"/>
          </svg>
          <span></span>
        </div>

        {/* Bottom Row */}
        <div className="footer__bottom">
          <p className="footer__love-text">Made with love for our forever beginning.</p>
          <p className="footer__copy">
            &copy; {new Date().getFullYear()} Aarav &amp; Meera. All rights reserved.
          </p>
        </div>
      </div>

      {/* Back to top */}
      <button
        className={`footer__back-top ${showTop ? 'visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Back to top"
      >
        <FiArrowUp aria-hidden="true" />
      </button>
    </footer>
  )
}

export default Footer
