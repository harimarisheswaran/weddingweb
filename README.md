# 💍 Aarav & Meera — Wedding Website

A complete, elegant, and fully responsive single-page wedding website built with **React 18 + Vite 5**.

## 🌹 Live Preview

Once running, visit: [http://localhost:5173/](http://localhost:5173/)

## 🛠️ Tech Stack

| Technology | Version |
|---|---|
| React | 18.3.x |
| Vite | 5.4.x |
| react-icons | 5.4.x |
| Google Fonts | Cormorant Garamond, Montserrat |
| CSS3 | Vanilla CSS with animations |

## 📦 Installation & Running

```bash
# 1. Navigate into the project directory
cd "wedding web"

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev

# 4. Open your browser and visit
#    http://localhost:5173/
```

## 📁 Project Structure

```
src/
├── main.jsx               # App entry point
├── App.jsx                # Root component with scroll reveal init
├── App.css                # App-level styles
├── index.css              # Global CSS variables, typography, utilities
└── components/
    ├── Navbar.jsx / .css          # Sticky nav with hamburger menu
    ├── Hero.jsx / .css            # Full-screen cinematic hero
    ├── OurStory.jsx / .css        # Three-column bride/groom/photo layout
    ├── QuoteSection.jsx / .css    # Full-width quote with botanical bg
    ├── Highlights.jsx / .css      # 3×2 wedding features grid
    ├── JourneyTimeline.jsx / .css # Alternating left/right timeline
    ├── WeddingEvents.jsx / .css   # Three event cards with hover overlay
    ├── WeddingSchedule.jsx / .css # Horizontal day schedule
    ├── Gallery.jsx / .css         # Masonry grid + lightbox
    ├── Countdown.jsx / .css       # Live countdown with glassmorphism
    ├── RSVP.jsx / .css            # Two-column RSVP form
    ├── Venue.jsx / .css           # Venue info + embedded map
    ├── FinalBanner.jsx / .css     # Full-width romantic closing banner
    └── Footer.jsx / .css          # Monogram footer with back-to-top
```

## 🎨 Color Palette

| Name | Hex |
|---|---|
| Primary Background | `#FFFDF9` |
| Secondary Background | `#F5EFEB` |
| Accent | `#C48E72` |
| Rose Gold | `#B8795D` |
| Soft Beige | `#E9DDD5` |
| Heading | `#2B2624` |
| Body Text | `#746B67` |

## ✨ Key Features

- **Hero** — Full-screen parallax background, fade-up animations, decorative lines
- **Navbar** — Transparent → frosted glass on scroll, hamburger mobile menu
- **Our Story** — Three-column layout with circular photo composition
- **Quote Section** — Elegant blockquote with decorative quotation marks
- **Highlights** — 6 icon cards with hover animations
- **Timeline** — Alternating left/right milestone cards
- **Events** — Three premium event cards with hover overlay
- **Schedule** — Horizontal timeline → vertical on mobile
- **Gallery** — CSS masonry grid + keyboard-navigable lightbox
- **Countdown** — Real-time countdown to Dec 14, 2026 at 9:30 AM
- **RSVP** — Full form with validation, loading state, success animation
- **Venue** — Info + Google Maps embedded iframe
- **Footer** — Monogram + back-to-top button

## 📱 Responsive Design

- **Desktop** — 1440px optimized, max-width 1200px
- **Tablet** — Two-column sections adapt naturally
- **Mobile** — Single column, touch-friendly, no horizontal scroll

---

*Made with love for the forever beginning of Aarav & Meera* 💕
