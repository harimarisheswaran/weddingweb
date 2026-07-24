import React from 'react'
import {
  FiHome, FiCamera, FiStar, FiMusic,
  FiCoffee, FiMapPin
} from 'react-icons/fi'
import './Highlights.css'

const highlights = [
  {
    id: 'accommodation',
    icon: <FiHome />,
    title: 'Accommodation',
    desc: 'Comfortable rooms and trusted nearby hotels are available for our guests.',
  },
  {
    id: 'attire',
    icon: <FiStar />,
    title: 'Wedding Attire',
    desc: 'Traditional, elegant, and festive outfits are recommended for the celebration.',
  },
  {
    id: 'parking',
    icon: <FiMapPin />,
    title: 'Parking Area',
    desc: 'Spacious and secure parking facilities will be available near the venue.',
  },
  {
    id: 'photography',
    icon: <FiCamera />,
    title: 'Photography',
    desc: 'Our professional photography team will capture every special memory.',
  },
  {
    id: 'celebration',
    icon: <FiMusic />,
    title: 'Celebration',
    desc: 'Join us for music, laughter, traditions, and unforgettable moments.',
  },
  {
    id: 'food',
    icon: <FiCoffee />,
    title: 'Food & Drinks',
    desc: 'Enjoy a carefully selected menu featuring delicious traditional dishes.',
  },
]

const Highlights = () => {
  return (
    <section id="events" className="highlights" aria-labelledby="highlights-heading">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-label">What to Expect</span>
          <h2 id="highlights-heading" className="section-title">Wedding Highlights</h2>
          <div className="divider"><div className="divider-dot"></div></div>
          <p className="section-subtitle">
            Everything you need to enjoy our celebration comfortably and beautifully.
          </p>
        </div>

        <div className="highlights__grid">
          {highlights.map((item, i) => (
            <article
              key={item.id}
              className="highlights__card reveal"
              style={{ transitionDelay: `${i * 0.08}s` }}
              aria-label={item.title}
            >
              <div className="highlights__icon-wrap" aria-hidden="true">
                <span className="highlights__icon">{item.icon}</span>
              </div>
              <h3 className="highlights__title">{item.title}</h3>
              <div className="highlights__line" aria-hidden="true"></div>
              <p className="highlights__desc">{item.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Highlights
