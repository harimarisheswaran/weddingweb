import React from 'react'
import { FiInstagram, FiFacebook, FiTwitter } from 'react-icons/fi'
import './OurStory.css'

const socialLinks = [
  { icon: <FiInstagram />, label: 'Instagram', href: '#' },
  { icon: <FiFacebook />, label: 'Facebook', href: '#' },
  { icon: <FiTwitter />, label: 'Twitter', href: '#' },
]

const OurStory = () => {
  return (
    <section id="our-story" className="story" aria-labelledby="story-heading">
      {/* Botanical background decoration */}
      <svg className="botanical-bg story__botanical" aria-hidden="true" viewBox="0 0 300 500" xmlns="http://www.w3.org/2000/svg">
        <path d="M50,400 C80,300 120,250 100,150 C80,50 40,30 60,100 C80,170 110,200 90,300" stroke="#C48E72" strokeWidth="1.5" fill="none"/>
        <ellipse cx="90" cy="200" rx="30" ry="15" stroke="#C48E72" strokeWidth="1" fill="none" transform="rotate(-20 90 200)"/>
        <ellipse cx="75" cy="260" rx="25" ry="12" stroke="#C48E72" strokeWidth="1" fill="none" transform="rotate(30 75 260)"/>
        <ellipse cx="105" cy="155" rx="22" ry="10" stroke="#C48E72" strokeWidth="1" fill="none" transform="rotate(-40 105 155)"/>
      </svg>

      <div className="container">
        {/* Header */}
        <div className="section-header reveal">
          <span className="section-label">About Us</span>
          <h2 id="story-heading" className="section-title">Our Story</h2>
          <div className="divider"><div className="divider-dot"></div></div>
          <p className="section-subtitle">Two different journeys brought together by one beautiful beginning.</p>
        </div>

        {/* Three Columns */}
        <div className="story__grid">
          {/* Left — Bride */}
          <div className="story__person story__person--left reveal-left">
            <div className="story__person-inner">
              <span className="story__role">The Bride</span>
              <h3 className="story__name">Emily Carter</h3>
              <div className="story__divider">
                <span></span><span className="story__divider-icon">♥</span><span></span>
              </div>
              <p className="story__bio">
                Emily is a warm-hearted designer who believes that the most beautiful moments are found in simple things. Her kindness, creativity, and cheerful spirit make every day memorable.
              </p>
              <div className="story__socials" aria-label="Emily's social media links">
                {socialLinks.map((s) => (
                  <a key={s.label} href={s.href} className="story__social-icon" aria-label={s.label}>
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Center — Photo Composition */}
          <div className="story__center reveal">
            <div className="story__amp" aria-hidden="true">&amp;</div>
            <div className="story__rings" aria-hidden="true">
              <div className="story__ring story__ring--1"></div>
              <div className="story__ring story__ring--2"></div>
            </div>
            <div className="story__photo-wrap">
              <img
                src="https://images.unsplash.com/photo-1606800052052-a08af7148866?w=600&q=80&auto=format&fit=crop"
                alt="Ethan and Emily together in a romantic garden setting"
                className="story__photo"
                onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80&auto=format&fit=crop' }}
              />
            </div>
            {/* Botanical leaf decorations */}
            <svg className="story__leaf story__leaf--tl" aria-hidden="true" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
              <path d="M10,70 C30,40 50,20 70,10 C50,30 40,55 10,70Z" fill="none" stroke="#C48E72" strokeWidth="1.2"/>
            </svg>
            <svg className="story__leaf story__leaf--br" aria-hidden="true" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
              <path d="M70,10 C50,40 30,60 10,70 C30,50 40,25 70,10Z" fill="none" stroke="#C48E72" strokeWidth="1.2"/>
            </svg>
          </div>

          {/* Right — Groom */}
          <div className="story__person story__person--right reveal-right">
            <div className="story__person-inner">
              <span className="story__role">The Groom</span>
              <h3 className="story__name">Ethan Brooks</h3>
              <div className="story__divider">
                <span></span><span className="story__divider-icon">♥</span><span></span>
              </div>
              <p className="story__bio">
                Ethan is a thoughtful and ambitious professional with a calm personality and a great sense of humour. He values family, friendship, and meaningful moments.
              </p>
              <div className="story__socials" aria-label="Ethan's social media links">
                {socialLinks.map((s) => (
                  <a key={s.label} href={s.href} className="story__social-icon" aria-label={s.label}>
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default OurStory
