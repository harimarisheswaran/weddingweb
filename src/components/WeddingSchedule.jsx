import React from 'react'
import {
  FiUsers, FiSun, FiHeart, FiCoffee,
  FiStar, FiMusic
} from 'react-icons/fi'
import './WeddingSchedule.css'

const schedule = [
  { time: '8:30 AM', label: 'Guest Welcome', icon: <FiUsers />, desc: 'Welcome guests at the venue' },
  { time: '9:00 AM', label: 'Ceremony Begins', icon: <FiSun />, desc: 'Traditional ceremony starts' },
  { time: '10:30 AM', label: 'Wedding Rituals', icon: <FiHeart />, desc: 'Sacred vows and rituals' },
  { time: '12:30 PM', label: 'Wedding Lunch', icon: <FiCoffee />, desc: 'A lavish traditional lunch' },
  { time: '6:30 PM', label: 'Reception', icon: <FiStar />, desc: 'Grand reception at the hall' },
  { time: '8:00 PM', label: 'Dinner & Celebration', icon: <FiMusic />, desc: 'Dinner with music and joy' },
]

const WeddingSchedule = () => {
  return (
    <section id="schedule" className="schedule" aria-labelledby="schedule-heading">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-label">The Big Day</span>
          <h2 id="schedule-heading" className="section-title">Our Special Day</h2>
          <div className="divider"><div className="divider-dot"></div></div>
          <p className="section-subtitle">A beautifully planned timeline to guide you through our celebration.</p>
        </div>

        {/* Schedule track */}
        <div className="schedule__track reveal">
          {schedule.map((item, i) => (
            <div key={i} className="schedule__item" aria-label={`${item.time} — ${item.label}`}>
              <div className="schedule__icon-wrap" aria-hidden="true">
                <span className="schedule__icon">{item.icon}</span>
              </div>
              <div className="schedule__connector" aria-hidden="true">
                <div className="schedule__connector-line"></div>
              </div>
              <div className="schedule__info">
                <span className="schedule__time">{item.time}</span>
                <h3 className="schedule__label">{item.label}</h3>
                <p className="schedule__desc">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WeddingSchedule
