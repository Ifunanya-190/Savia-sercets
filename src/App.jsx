import { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { Preloader } from './components/Preloader'
import { SilkCursor } from './components/SilkCursor'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { MarqueeRibbon } from './components/MarqueeRibbon'
import { CollectionSection } from './components/CollectionSection'
import { ArtistrySection } from './components/ArtistrySection'
import { LookbookSection } from './components/LookbookSection'
import { ReviewsSection } from './components/ReviewsSection'
import { GrandFooter } from './components/GrandFooter'
import { BookingDrawer } from './components/BookingDrawer'
import { FloatingConcierge } from './components/FloatingConcierge'

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false)
  const [selectedStyle, setSelectedStyle] = useState(null)
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('savia-theme') || 'light'
    } catch {
      return 'light'
    }
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('savia-theme', theme)
    } catch {
      // ignore storage errors
    }
  }, [theme])

  const openBooking = (style = null) => {
    if (style) setSelectedStyle(style)
    setBookingOpen(true)
  }

  const handleToggleTheme = (nextTheme) => {
    document.documentElement.setAttribute('data-theme', nextTheme)
    setTheme(nextTheme)
  }

  return (
    <MotionConfig reducedMotion="user">
      {/* Subtle tactile paper/velvet grain overlay */}
      <div className="paper-grain" aria-hidden="true" />

      {/* Bespoke desktop trailing silk cursor */}
      <SilkCursor />

      {/* Velvet burgundy curtain preloader drawing the SS monogram + official Savia Secrets logo */}
      <Preloader />

      <div
        className="relative min-h-screen transition-colors duration-500"
        style={{ backgroundColor: 'var(--bg)', color: 'var(--ink)' }}
      >
        <Navbar
          onBook={() => openBooking()}
          theme={theme}
          onToggleTheme={handleToggleTheme}
        />

        <main>
          <HeroSection onBook={() => openBooking()} theme={theme} />
          <MarqueeRibbon />
          <CollectionSection
            onSelectStyle={(style) => openBooking(style)}
            theme={theme}
          />
          <ArtistrySection onBook={() => openBooking()} theme={theme} />
          <LookbookSection theme={theme} />
          <ReviewsSection onBook={() => openBooking()} />
        </main>

        <GrandFooter
          onBook={() => openBooking()}
          onSelectStyle={(style) => openBooking(style)}
        />
      </div>

      {/* Interactive WhatsApp + Instagram Concierge Booking Drawer */}
      <BookingDrawer
        isOpen={bookingOpen}
        initialStyle={selectedStyle}
        onClose={() => setBookingOpen(false)}
        theme={theme}
      />

      {/* Quiet Floating Quick-Book Pill */}
      <FloatingConcierge onBook={() => openBooking()} theme={theme} />
    </MotionConfig>
  )
}
