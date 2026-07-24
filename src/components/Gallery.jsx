import React, { useState, useEffect, useCallback } from 'react'
import { FiX, FiChevronLeft, FiChevronRight, FiMaximize2 } from 'react-icons/fi'
import './Gallery.css'

const FALLBACK = 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80&auto=format&fit=crop'

const handleImgError = (e) => {
  if (e.target.src !== FALLBACK) e.target.src = FALLBACK
}

const images = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&q=80&auto=format&fit=crop',
    thumb: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=400&q=75&auto=format&fit=crop',
    alt: 'Couple sharing a tender moment in a garden',
    size: 'tall',
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80&auto=format&fit=crop',
    thumb: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=400&q=75&auto=format&fit=crop',
    alt: 'Elegant couple portrait during the golden hour',
    size: 'wide',
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80&auto=format&fit=crop',
    thumb: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=400&q=75&auto=format&fit=crop',
    alt: 'Romantic pre-wedding photoshoot in lush greenery',
    size: 'normal',
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&q=80&auto=format&fit=crop',
    thumb: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=400&q=75&auto=format&fit=crop',
    alt: 'Bride in a beautiful traditional Indian wedding dress',
    size: 'tall',
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80&auto=format&fit=crop',
    thumb: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=400&q=75&auto=format&fit=crop',
    alt: 'Elegant wedding ceremony with floral decorations',
    size: 'normal',
  },
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&q=80&auto=format&fit=crop',
    thumb: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=400&q=75&auto=format&fit=crop',
    alt: 'Couple walking hand in hand through beautiful flower fields',
    size: 'wide',
  },
  {
    id: 7,
    src: 'https://images.unsplash.com/photo-1561737698-28b2a2b70a69?w=800&q=80&auto=format&fit=crop',
    thumb: 'https://images.unsplash.com/photo-1561737698-28b2a2b70a69?w=400&q=75&auto=format&fit=crop',
    alt: 'Gorgeous wedding floral arrangement and decorations',
    size: 'normal',
  },
  {
    id: 8,
    src: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=800&q=80&auto=format&fit=crop',
    thumb: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=400&q=75&auto=format&fit=crop',
    alt: 'Beautiful sunset wedding venue with warm golden lighting',
    size: 'normal',
  },
]

const Gallery = () => {
  const [lightbox, setLightbox] = useState(null) // index of open image

  const openLightbox = (index) => setLightbox(index)
  const closeLightbox = () => setLightbox(null)

  const prev = useCallback(() => {
    setLightbox((i) => (i - 1 + images.length) % images.length)
  }, [])

  const next = useCallback(() => {
    setLightbox((i) => (i + 1) % images.length)
  }, [])

  // Keyboard navigation
  useEffect(() => {
    if (lightbox === null) return
    const handleKey = (e) => {
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [lightbox, prev, next])

  // Prevent body scroll when lightbox open
  useEffect(() => {
    document.body.style.overflow = lightbox !== null ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [lightbox])

  return (
    <section id="gallery" className="gallery" aria-labelledby="gallery-heading">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-label">Our Memories</span>
          <h2 id="gallery-heading" className="section-title">Captured Moments</h2>
          <div className="divider"><div className="divider-dot"></div></div>
          <p className="section-subtitle">A collection of memories from our beautiful journey together.</p>
        </div>

        {/* Masonry Grid */}
        <div className="gallery__grid reveal">
          {images.map((img, i) => (
            <button
              key={img.id}
              className={`gallery__item gallery__item--${img.size}`}
              onClick={() => openLightbox(i)}
              aria-label={`Open image: ${img.alt}`}
            >
              <img
                src={img.thumb}
                alt={img.alt}
                className="gallery__img"
                loading="lazy"
                onError={handleImgError}
              />
              <div className="gallery__item-overlay" aria-hidden="true">
                <FiMaximize2 className="gallery__view-icon" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
          onClick={closeLightbox}
        >
          <button
            className="lightbox__close"
            onClick={closeLightbox}
            aria-label="Close lightbox"
          >
            <FiX />
          </button>

          <button
            className="lightbox__nav lightbox__nav--prev"
            onClick={(e) => { e.stopPropagation(); prev() }}
            aria-label="Previous image"
          >
            <FiChevronLeft />
          </button>

          <div className="lightbox__img-wrap" onClick={(e) => e.stopPropagation()}>
            <img
              src={images[lightbox].src}
              alt={images[lightbox].alt}
              className="lightbox__img"
              onError={handleImgError}
            />
            <p className="lightbox__caption">{images[lightbox].alt}</p>
          </div>

          <button
            className="lightbox__nav lightbox__nav--next"
            onClick={(e) => { e.stopPropagation(); next() }}
            aria-label="Next image"
          >
            <FiChevronRight />
          </button>

          <div className="lightbox__counter" aria-live="polite">
            {lightbox + 1} / {images.length}
          </div>
        </div>
      )}
    </section>
  )
}

export default Gallery
