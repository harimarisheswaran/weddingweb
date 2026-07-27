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
            <div className="footer__monogram-wrap" aria-label="Ethan and Emily monogram logo">
              <svg className="footer__logo-svg" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                {/* Outer dashed ring */}
                <circle cx="40" cy="40" r="37" stroke="#C48E72" strokeWidth="0.8" strokeDasharray="2.5 3.5" opacity="0.6"/>
                {/* Inner solid ring */}
                <circle cx="40" cy="40" r="30" stroke="#C48E72" strokeWidth="0.5" opacity="0.3"/>
                {/* E left */}
                <text x="12" y="48" fontFamily="Georgia, serif" fontSize="24" fontStyle="italic" fontWeight="400" fill="#2B2624" opacity="0.9">E</text>
                {/* ampersand center */}
                <text x="33" y="46" fontFamily="Georgia, serif" fontSize="13" fontStyle="italic" fill="#C48E72">&#38;</text>
                {/* E right */}
                <text x="45" y="48" fontFamily="Georgia, serif" fontSize="24" fontStyle="italic" fontWeight="400" fill="#2B2624" opacity="0.9">E</text>
                {/* Top diamond */}
                <polygon points="40,2 42,5 40,8 38,5" fill="#C48E72" opacity="0.8"/>
                {/* Bottom diamond */}
                <polygon points="40,72 42,75 40,78 38,75" fill="#C48E72" opacity="0.8"/>
                {/* Side dots */}
                <circle cx="3" cy="40" r="1.5" fill="#C48E72" opacity="0.5"/>
                <circle cx="77" cy="40" r="1.5" fill="#C48E72" opacity="0.5"/>
              </svg>
            </div>
            <h2 className="footer__couple">Ethan &amp; Emily</h2>
            <p className="footer__wedding-date">December 14th, 2026</p>
            <p className="footer__location">New York, NY</p>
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
              <span className="footer__hashtag">#EthanEmily2026</span>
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
            &copy; {new Date().getFullYear()} Ethan &amp; Emily. All rights reserved.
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
