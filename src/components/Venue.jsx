import React from 'react'
import { FiMapPin, FiClock, FiPhone, FiNavigation } from 'react-icons/fi'
import './Venue.css'

const Venue = () => {
  return (
    <section id="contact" className="venue" aria-labelledby="venue-heading">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-label">Find Us</span>
          <h2 id="venue-heading" className="section-title">Wedding Venue</h2>
          <div className="divider"><div className="divider-dot"></div></div>
          <p className="section-subtitle">We look forward to welcoming you to our celebration.</p>
        </div>

        <div className="venue__grid">
          {/* Left — Venue Info */}
          <div className="venue__info reveal-left">
            <div className="venue__badge" aria-hidden="true">
              <FiMapPin />
            </div>

            <h3 className="venue__name">Sri Lakshmi Mahal</h3>
            <p className="venue__address">Coimbatore, Tamil Nadu, India</p>

            <div className="venue__details">
              <div className="venue__detail-item">
                <FiClock aria-hidden="true" />
                <div>
                  <span className="venue__detail-label">Ceremony</span>
                  <span className="venue__detail-value">9:30 AM — Sri Lakshmi Mahal</span>
                </div>
              </div>
              <div className="venue__detail-item">
                <FiClock aria-hidden="true" />
                <div>
                  <span className="venue__detail-label">Reception & Dinner</span>
                  <span className="venue__detail-value">6:30 PM — Grand Convention Centre</span>
                </div>
              </div>
              <div className="venue__detail-item">
                <FiPhone aria-hidden="true" />
                <div>
                  <span className="venue__detail-label">Contact</span>
                  <span className="venue__detail-value">+91 98765 43210</span>
                </div>
              </div>
            </div>

            <a
              href="https://maps.google.com/?q=Coimbatore+Tamil+Nadu"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary venue__directions-btn"
              aria-label="Get directions to Sri Lakshmi Mahal"
            >
              <FiNavigation aria-hidden="true" />
              Get Directions
            </a>
          </div>

          {/* Right — Map Placeholder */}
          <div className="venue__map-wrap reveal-right">
            <div className="venue__map" role="region" aria-label="Map of Sri Lakshmi Mahal, Coimbatore">
              <iframe
                title="Sri Lakshmi Mahal Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125321.46895986!2d76.9255!3d11.0168!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba859af2f971cb5%3A0x2fc1c81e183ed282!2sCoimbatore%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1690000000000"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Venue
