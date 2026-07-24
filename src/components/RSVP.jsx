import React, { useState } from 'react'
import { FiUser, FiMail, FiPhone, FiUsers, FiCheck } from 'react-icons/fi'
import './RSVP.css'

const initialForm = {
  name: '',
  email: '',
  phone: '',
  guests: '1',
  attending: '',
  event: '',
  food: '',
  message: '',
}

const RSVP = () => {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const validate = () => {
    const errs = {}
    if (!form.name.trim()) errs.name = 'Full name is required.'
    if (!form.email.trim()) errs.email = 'Email address is required.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Enter a valid email address.'
    if (!form.phone.trim()) errs.phone = 'Phone number is required.'
    if (!form.attending) errs.attending = 'Please select your attendance.'
    if (!form.food) errs.food = 'Please select your food preference.'
    return errs
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    setSubmitting(true)
    // Simulate async submission
    setTimeout(() => {
      setSubmitting(false)
      setSubmitted(true)
    }, 1400)
  }

  const handleReset = () => {
    setForm(initialForm)
    setErrors({})
    setSubmitted(false)
  }

  return (
    <section id="rsvp" className="rsvp" aria-labelledby="rsvp-heading">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-label">Join Us</span>
          <h2 id="rsvp-heading" className="section-title">Will You Join Us?</h2>
          <div className="divider"><div className="divider-dot"></div></div>
          <p className="section-subtitle">Your presence will make our celebration even more meaningful.</p>
        </div>

        <div className="rsvp__grid">
          {/* Left — info */}
          <div className="rsvp__info reveal-left">
            <div className="rsvp__info-img-wrap">
              <img
                src="https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80&auto=format&fit=crop"
                alt="Aarav and Meera — romantic wedding portrait"
                className="rsvp__info-img"
              />
              <div className="rsvp__info-img-badge">
                <span>Dec</span>
                <strong>14</strong>
                <span>2026</span>
              </div>
            </div>

            <div className="rsvp__contact-details">
              <h3 className="rsvp__contact-title">Contact Us</h3>
              <div className="rsvp__contact-item">
                <FiPhone aria-hidden="true" />
                <span>+91 98765 43210</span>
              </div>
              <div className="rsvp__contact-item">
                <FiMail aria-hidden="true" />
                <span>aaravmeera2026@gmail.com</span>
              </div>
              <div className="rsvp__contact-item">
                <FiUsers aria-hidden="true" />
                <span>Sri Lakshmi Mahal, Coimbatore</span>
              </div>
            </div>
          </div>

          {/* Right — form */}
          <div className="rsvp__form-wrap reveal-right">
            {submitted ? (
              <div className="rsvp__success" role="alert">
                <div className="rsvp__success-icon">
                  <FiCheck aria-hidden="true" />
                </div>
                <h3 className="rsvp__success-title">Thank You!</h3>
                <p className="rsvp__success-msg">
                  Your RSVP has been received. We're so excited to celebrate with you!
                </p>
                <button className="btn-outline" onClick={handleReset}>
                  Submit Another Response
                </button>
              </div>
            ) : (
              <form
                className="rsvp__form"
                onSubmit={handleSubmit}
                noValidate
                aria-label="RSVP form"
              >
                {/* Row 1: Name + Email */}
                <div className="rsvp__row">
                  <div className="rsvp__field">
                    <label htmlFor="rsvp-name" className="rsvp__label">
                      <FiUser aria-hidden="true" /> Full Name *
                    </label>
                    <input
                      id="rsvp-name"
                      name="name"
                      type="text"
                      className={`rsvp__input ${errors.name ? 'error' : ''}`}
                      placeholder="Your full name"
                      value={form.name}
                      onChange={handleChange}
                      autoComplete="name"
                    />
                    {errors.name && <span className="rsvp__error" role="alert">{errors.name}</span>}
                  </div>

                  <div className="rsvp__field">
                    <label htmlFor="rsvp-email" className="rsvp__label">
                      <FiMail aria-hidden="true" /> Email Address *
                    </label>
                    <input
                      id="rsvp-email"
                      name="email"
                      type="email"
                      className={`rsvp__input ${errors.email ? 'error' : ''}`}
                      placeholder="your@email.com"
                      value={form.email}
                      onChange={handleChange}
                      autoComplete="email"
                    />
                    {errors.email && <span className="rsvp__error" role="alert">{errors.email}</span>}
                  </div>
                </div>

                {/* Row 2: Phone + Guests */}
                <div className="rsvp__row">
                  <div className="rsvp__field">
                    <label htmlFor="rsvp-phone" className="rsvp__label">
                      <FiPhone aria-hidden="true" /> Phone Number *
                    </label>
                    <input
                      id="rsvp-phone"
                      name="phone"
                      type="tel"
                      className={`rsvp__input ${errors.phone ? 'error' : ''}`}
                      placeholder="+91 XXXXX XXXXX"
                      value={form.phone}
                      onChange={handleChange}
                      autoComplete="tel"
                    />
                    {errors.phone && <span className="rsvp__error" role="alert">{errors.phone}</span>}
                  </div>

                  <div className="rsvp__field">
                    <label htmlFor="rsvp-guests" className="rsvp__label">
                      <FiUsers aria-hidden="true" /> Number of Guests
                    </label>
                    <select
                      id="rsvp-guests"
                      name="guests"
                      className="rsvp__input rsvp__select"
                      value={form.guests}
                      onChange={handleChange}
                    >
                      {[1,2,3,4,5,6].map(n => (
                        <option key={n} value={n}>{n}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Row 3: Attending + Event */}
                <div className="rsvp__row">
                  <div className="rsvp__field">
                    <label htmlFor="rsvp-attending" className="rsvp__label">Attending? *</label>
                    <select
                      id="rsvp-attending"
                      name="attending"
                      className={`rsvp__input rsvp__select ${errors.attending ? 'error' : ''}`}
                      value={form.attending}
                      onChange={handleChange}
                    >
                      <option value="">Select...</option>
                      <option value="yes">Yes, I'll be there!</option>
                      <option value="no">Regretfully, no.</option>
                    </select>
                    {errors.attending && <span className="rsvp__error" role="alert">{errors.attending}</span>}
                  </div>

                  <div className="rsvp__field">
                    <label htmlFor="rsvp-event" className="rsvp__label">Event Selection</label>
                    <select
                      id="rsvp-event"
                      name="event"
                      className="rsvp__input rsvp__select"
                      value={form.event}
                      onChange={handleChange}
                    >
                      <option value="">All events</option>
                      <option value="ceremony">Wedding Ceremony (9:30 AM)</option>
                      <option value="reception">Reception (6:30 PM)</option>
                      <option value="dinner">Dinner (8:00 PM)</option>
                    </select>
                  </div>
                </div>

                {/* Food Preference */}
                <div className="rsvp__field">
                  <label className="rsvp__label">Food Preference *</label>
                  <div className="rsvp__radio-group" role="radiogroup" aria-label="Food preference">
                    {[
                      { value: 'vegetarian', label: 'Vegetarian' },
                      { value: 'nonvegetarian', label: 'Non-Vegetarian' },
                    ].map((opt) => (
                      <label key={opt.value} className="rsvp__radio-label">
                        <input
                          type="radio"
                          name="food"
                          value={opt.value}
                          checked={form.food === opt.value}
                          onChange={handleChange}
                          className="rsvp__radio"
                        />
                        <span className="rsvp__radio-custom" aria-hidden="true"></span>
                        {opt.label}
                      </label>
                    ))}
                  </div>
                  {errors.food && <span className="rsvp__error" role="alert">{errors.food}</span>}
                </div>

                {/* Message */}
                <div className="rsvp__field">
                  <label htmlFor="rsvp-message" className="rsvp__label">Message (Optional)</label>
                  <textarea
                    id="rsvp-message"
                    name="message"
                    className="rsvp__input rsvp__textarea"
                    placeholder="Share a message or any special requirements..."
                    value={form.message}
                    onChange={handleChange}
                    rows={4}
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="btn-primary rsvp__submit"
                  disabled={submitting}
                  aria-label="Send RSVP"
                >
                  {submitting ? (
                    <span className="rsvp__spinner" aria-label="Submitting..."></span>
                  ) : (
                    'Send RSVP'
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default RSVP
