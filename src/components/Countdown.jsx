import React, { useState, useEffect } from 'react'
import './Countdown.css'

const TARGET_DATE = new Date('2026-12-14T09:30:00')

const pad = (n) => String(n).padStart(2, '0')

const getTimeLeft = () => {
  const now = new Date()
  const diff = TARGET_DATE - now

  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

const Countdown = () => {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft)

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(getTimeLeft())
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  const units = [
    { value: timeLeft.days, label: 'Days' },
    { value: timeLeft.hours, label: 'Hours' },
    { value: timeLeft.minutes, label: 'Minutes' },
    { value: timeLeft.seconds, label: 'Seconds' },
  ]

  return (
    <section className="countdown" aria-labelledby="countdown-heading">
      {/* Background Image */}
      <div className="countdown__bg" aria-hidden="true">
        <img
          src="https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=1920&q=80&auto=format&fit=crop"
          alt=""
          className="countdown__bg-img"
        />
        <div className="countdown__overlay"></div>
      </div>

      <div className="container">
        <div className="countdown__content reveal">
          <span className="countdown__label">The Wedding</span>
          <h2 id="countdown-heading" className="countdown__title">
            Counting Down to Forever
          </h2>

          {/* Decorative divider */}
          <div className="countdown__sep" aria-hidden="true">
            <span></span>
            <span className="countdown__heart">♥</span>
            <span></span>
          </div>

          {/* Countdown boxes */}
          <div className="countdown__grid" role="timer" aria-live="polite" aria-atomic="true" aria-label="Time until the wedding">
            {units.map((unit, i) => (
              <div key={unit.label} className="countdown__box">
                <div className="countdown__value" aria-label={`${unit.value} ${unit.label}`}>
                  {pad(unit.value)}
                </div>
                <div className="countdown__unit-label">{unit.label}</div>
              </div>
            ))}
          </div>

          <p className="countdown__date-text">December 14th, 2026 at 9:30 AM</p>
          <p className="countdown__location">Coimbatore, Tamil Nadu</p>
        </div>
      </div>
    </section>
  )
}

export default Countdown
