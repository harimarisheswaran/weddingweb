import React from 'react'
import './JourneyTimeline.css'

const events = [
  {
    id: 1,
    date: 'January 2021',
    title: 'First Meeting',
    story:
      'We first crossed paths at a mutual friend\'s gathering in Chennai. What started as a brief introduction quickly turned into an evening of endless laughter and conversation.',
    img: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=300&q=80&auto=format&fit=crop',
    alt: 'Two people meeting for the first time at a gathering',
    side: 'left',
  },
  {
    id: 2,
    date: 'March 2021',
    title: 'First Coffee Date',
    story:
      'Over cups of filter coffee at a cosy café in Coimbatore, we discovered just how much we had in common. That quiet afternoon felt like the beginning of something extraordinary.',
    img: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=300&q=80&auto=format&fit=crop',
    alt: 'A cozy coffee date at a warm café',
    side: 'right',
  },
  {
    id: 3,
    date: 'August 2022',
    title: 'Our First Trip',
    story:
      'We explored the misty hills of Munnar together — our first adventure as a couple. Every breathtaking view became even more beautiful with each other\'s company.',
    img: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=300&q=80&auto=format&fit=crop',
    alt: 'A scenic landscape during the couple\'s first trip',
    side: 'left',
  },
  {
    id: 4,
    date: 'February 2025',
    title: 'The Proposal',
    story:
      'Under a sky full of stars, Ethan got down on one knee at a candlelit rooftop in New York City. With tears of joy and a resounding yes, forever began.',
    img: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=300&q=80&auto=format&fit=crop',
    alt: 'A romantic proposal under the stars',
    side: 'right',
  },
  {
    id: 5,
    date: 'December 2026',
    title: 'Wedding Day',
    story:
      'The day we have been waiting for. Surrounded by our families and closest friends, we begin our journey as husband and wife — a beautiful forever.',
    img: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=300&q=80&auto=format&fit=crop',
    alt: 'The wedding day celebration',
    side: 'left',
  },
]

const JourneyTimeline = () => {
  return (
    <section className="timeline" aria-labelledby="timeline-heading">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-label">How We Got Here</span>
          <h2 id="timeline-heading" className="section-title">Our Journey</h2>
          <div className="divider"><div className="divider-dot"></div></div>
          <p className="section-subtitle">Every chapter brought us closer to this beautiful day.</p>
        </div>

        <div className="timeline__track" aria-label="Our journey timeline">
          {/* Center vertical line */}
          <div className="timeline__line" aria-hidden="true"></div>

          {events.map((ev, i) => (
            <div
              key={ev.id}
              className={`timeline__item timeline__item--${ev.side} ${ev.side === 'left' ? 'reveal-left' : 'reveal-right'}`}
              style={{ transitionDelay: `${i * 0.12}s` }}
            >
              <div className="timeline__card">
                {/* Image */}
                <div className="timeline__img-wrap">
                  <img
                    src={ev.img}
                    alt={ev.alt}
                    className="timeline__img"
                    onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1519741497674-611481863552?w=300&q=80&auto=format&fit=crop' }}
                  />
                </div>
                {/* Content */}
                <div className="timeline__content">
                  <span className="timeline__date">{ev.date}</span>
                  <h3 className="timeline__title">{ev.title}</h3>
                  <p className="timeline__story">{ev.story}</p>
                </div>
              </div>

              {/* Dot on the center line */}
              <div className="timeline__dot" aria-hidden="true">
                <div className="timeline__dot-inner"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default JourneyTimeline
