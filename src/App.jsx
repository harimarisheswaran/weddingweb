import React, { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import OurStory from './components/OurStory'
import QuoteSection from './components/QuoteSection'
import Highlights from './components/Highlights'
import JourneyTimeline from './components/JourneyTimeline'
import WeddingEvents from './components/WeddingEvents'
import WeddingSchedule from './components/WeddingSchedule'
import Gallery from './components/Gallery'
import Countdown from './components/Countdown'
import RSVP from './components/RSVP'
import Venue from './components/Venue'
import FinalBanner from './components/FinalBanner'
import Footer from './components/Footer'
import './App.css'

function App() {
  // Scroll reveal observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.12 }
    )

    const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right')
    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <OurStory />
        <QuoteSection />
        <Highlights />
        <JourneyTimeline />
        <WeddingEvents />
        <WeddingSchedule />
        <Gallery />
        <Countdown />
        <RSVP />
        <Venue />
        <FinalBanner />
      </main>
      <Footer />
    </div>
  )
}

export default App
