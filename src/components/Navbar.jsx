import React, { useState, useEffect } from 'react'
import './Navbar.css'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Our Story', href: '#our-story' },
  { label: 'Events', href: '#events' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Schedule', href: '#schedule' },
  { label: 'Contact', href: '#contact' },
]

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeLink, setActiveLink] = useState('#home')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60)

      // Update active link based on scroll position
      const sections = navLinks.map(l => l.href.slice(1))
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && window.scrollY >= el.offsetTop - 100) {
          setActiveLink(`#${sections[i]}`)
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (href) => {
    setActiveLink(href)
    setMenuOpen(false)
    const el = document.querySelector(href)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} role="navigation" aria-label="Main navigation">
      <div className="navbar__inner">
        {/* Monogram */}
        <a href="#home" className="navbar__logo" aria-label="Ethan &amp; Emily Home" onClick={(e) => { e.preventDefault(); handleNavClick('#home') }}>
          <svg className="navbar__logo-svg" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            {/* Outer decorative ring */}
            <circle cx="32" cy="32" r="29" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 3" opacity="0.5"/>
            {/* Inner ring */}
            <circle cx="32" cy="32" r="24" stroke="currentColor" strokeWidth="0.6" opacity="0.35"/>
            {/* E left */}
            <text x="13" y="38" fontFamily="Georgia, serif" fontSize="18" fontStyle="italic" fontWeight="400" fill="currentColor" opacity="0.95">E</text>
            {/* ampersand */}
            <text x="27" y="37" fontFamily="Georgia, serif" fontSize="10" fontStyle="italic" fill="#C48E72" opacity="1">&amp;</text>
            {/* E right */}
            <text x="36" y="38" fontFamily="Georgia, serif" fontSize="18" fontStyle="italic" fontWeight="400" fill="currentColor" opacity="0.95">E</text>
            {/* Top decorative dot */}
            <circle cx="32" cy="4" r="1.5" fill="#C48E72"/>
            <circle cx="32" cy="60" r="1.5" fill="#C48E72"/>
          </svg>
        </a>

        {/* Desktop Links */}
        <ul className="navbar__links" role="list">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`navbar__link ${activeLink === link.href ? 'active' : ''}`}
                onClick={(e) => { e.preventDefault(); handleNavClick(link.href) }}
                aria-current={activeLink === link.href ? 'page' : undefined}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* RSVP Button */}
        <a
          href="#rsvp"
          className="navbar__rsvp btn-outline"
          onClick={(e) => { e.preventDefault(); handleNavClick('#rsvp') }}
          aria-label="RSVP for the wedding"
        >
          RSVP
        </a>

        {/* Hamburger */}
        <button
          className={`navbar__hamburger ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`navbar__mobile ${menuOpen ? 'open' : ''}`} aria-hidden={!menuOpen}>
        <ul role="list">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`navbar__mobile-link ${activeLink === link.href ? 'active' : ''}`}
                onClick={(e) => { e.preventDefault(); handleNavClick(link.href) }}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#rsvp"
              className="navbar__mobile-rsvp btn-primary"
              onClick={(e) => { e.preventDefault(); handleNavClick('#rsvp') }}
            >
              RSVP
            </a>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
