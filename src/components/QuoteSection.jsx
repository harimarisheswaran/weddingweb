import React from 'react'
import './QuoteSection.css'

const QuoteSection = () => {
  return (
    <section className="quote-section" aria-label="Romantic quote section">
      {/* Botanical background pattern */}
      <svg className="quote__botanical" aria-hidden="true" viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
        <circle cx="30" cy="30" r="20" fill="none" stroke="#C48E72" strokeWidth="0.8"/>
        <circle cx="370" cy="170" r="20" fill="none" stroke="#C48E72" strokeWidth="0.8"/>
        <path d="M0,100 Q100,50 200,100 Q300,150 400,100" fill="none" stroke="#C48E72" strokeWidth="0.6"/>
        <path d="M0,120 Q100,70 200,120 Q300,170 400,120" fill="none" stroke="#C48E72" strokeWidth="0.4"/>
      </svg>

      <div className="container">
        <div className="quote__box reveal">
          {/* Opening quote mark */}
          <span className="quote__mark quote__mark--open" aria-hidden="true">&ldquo;</span>

          <blockquote className="quote__text" cite="https://en.wikipedia.org/wiki/Alfred,_Lord_Tennyson">
            <p>Better to have loved and lost,<br />than never to have loved at all.</p>
          </blockquote>

          <div className="quote__divider" aria-hidden="true">
            <span></span>
            <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
              <path d="M12 2C8 8 4 10 2 12c2 2 6 4 10 10 4-6 8-8 10-10-2-2-6-4-10-10z" fill="#C48E72"/>
            </svg>
            <span></span>
          </div>

          <cite className="quote__author">— Alfred Lord Tennyson</cite>

          {/* Closing quote mark */}
          <span className="quote__mark quote__mark--close" aria-hidden="true">&rdquo;</span>
        </div>
      </div>
    </section>
  )
}

export default QuoteSection
