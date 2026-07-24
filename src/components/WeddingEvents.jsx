import React from 'react'
import { FiCalendar, FiClock, FiMapPin, FiExternalLink } from 'react-icons/fi'
import './WeddingEvents.css'

const events = [
  {
    id: 'ceremony',
    title: 'Wedding Ceremony',
    date: 'December 14th, 2026',
    time: '9:30 AM',
    venue: 'Sri Lakshmi Mahal',
    location: 'Coimbatore, Tamil Nadu',
    img: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80&auto=format&fit=crop',
    alt: 'Elegant wedding ceremony hall decorated with flowers',
    mapUrl: 'https://maps.google.com/?q=Coimbatore+Tamil+Nadu',
  },
  {
    id: 'reception',
    title: 'Wedding Reception',
    date: 'December 14th, 2026',
    time: '6:30 PM',
    venue: 'Grand Convention Centre',
    location: 'Coimbatore, Tamil Nadu',
    img: 'https://images.unsplash.com/photo-1511795409834-432f7b1728b2?w=800&q=80&auto=format&fit=crop',
    alt: 'Beautifully lit wedding reception venue',
    mapUrl: 'https://maps.google.com/?q=Coimbatore+Tamil+Nadu',
  },
  {
    id: 'dinner',
    title: 'Dinner Celebration',
    date: 'December 14th, 2026',
    time: '8:00 PM',
    venue: 'Grand Convention Centre',
    location: 'Coimbatore, Tamil Nadu',
    img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80&auto=format&fit=crop',
    alt: 'Festive dinner celebration table setup',
    mapUrl: 'https://maps.google.com/?q=Coimbatore+Tamil+Nadu',
  },
]

const WeddingEvents = () => {
  return (
    <section id="events-detail" className="wedding-events" aria-labelledby="events-heading">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-label">Mark Your Calendar</span>
          <h2 id="events-heading" className="section-title">Wedding Events</h2>
          <div className="divider"><div className="divider-dot"></div></div>
          <p className="section-subtitle">Three celebrations, one beautiful day. Join us for all the joyful moments.</p>
        </div>

        <div className="events__grid">
          {events.map((ev, i) => (
            <article
              key={ev.id}
              className="event-card reveal"
              style={{ transitionDelay: `${i * 0.12}s` }}
              aria-label={ev.title}
            >
              {/* Image */}
              <div className="event-card__img-wrap">
                <img
                  src={ev.img}
                  alt={ev.alt}
                  className="event-card__img"
                  loading="lazy"
                  onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80&auto=format&fit=crop' }}
                />
                <div className="event-card__overlay" aria-hidden="true"></div>
                {/* Overlay content */}
                <div className="event-card__overlay-content" aria-hidden="true">
                  <span className="event-card__overlay-label">View Details</span>
                </div>
              </div>

              {/* Content */}
              <div className="event-card__body">
                <h3 className="event-card__title">{ev.title}</h3>

                <div className="event-card__meta">
                  <div className="event-card__meta-item">
                    <FiCalendar aria-hidden="true" />
                    <span>{ev.date}</span>
                  </div>
                  <div className="event-card__meta-item">
                    <FiClock aria-hidden="true" />
                    <span>{ev.time}</span>
                  </div>
                  <div className="event-card__meta-item">
                    <FiMapPin aria-hidden="true" />
                    <span>{ev.venue}, {ev.location}</span>
                  </div>
                </div>

                <a
                  href={ev.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline event-card__btn"
                  aria-label={`View location for ${ev.title}`}
                >
                  <FiExternalLink aria-hidden="true" />
                  View Location
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WeddingEvents
