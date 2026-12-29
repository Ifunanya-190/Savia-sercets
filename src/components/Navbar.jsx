import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { SaviaWordmark } from './SaviaLogo'
import { MagneticButton } from './MagneticButton'
import { ThemeToggle } from './ThemeToggle'
import { InstagramIcon, WhatsAppIcon } from './Icons'
import { STUDIO, getWhatsAppUrl } from '../data/studio'

const NAV_LINKS = [
  { label: 'Lash Menu', href: '#collection' },
  { label: 'The Craft', href: '#artistry' },
  { label: 'Lookbook', href: '#lookbook' },
  { label: 'Love Notes', href: '#reviews' },
]

export function Navbar({ onBook, theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const isBurgundy = theme === 'burgundy'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay: 2.0, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          scrolled ? 'py-3' : 'py-5 md:py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div
            className={`flex items-center justify-between transition-all duration-700 rounded-full border ${
              scrolled ? 'px-5 md:px-7 py-2 backdrop-blur-xl' : 'px-1 py-1 border-transparent'
            }`}
            style={{
              backgroundColor: scrolled ? 'var(--bg-elevated)' : 'transparent',
              borderColor: scrolled ? 'var(--border)' : 'transparent',
              boxShadow: scrolled ? 'var(--shadow-float)' : 'none',
            }}
          >
            {/* EXACT Official Savia Secrets Logo */}
            <a
              href="#top"
              data-cursor="HOME"
              className="focus:outline-none group flex items-center py-0.5 transition-opacity hover:opacity-85 shrink-0"
              aria-label="Savia Secrets Home"
            >
              <SaviaWordmark
                variant="wordmark"
                lightInk={isBurgundy}
                className={`transition-all duration-500 w-auto ${
                  scrolled ? 'h-8 sm:h-9' : 'h-9 sm:h-11 md:h-12'
                }`}
              />
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  style={{ color: 'var(--ink-secondary)' }}
                  className="relative font-sans text-[11px] uppercase tracking-[0.26em] hover:opacity-100 transition-colors font-normal py-1 group"
                >
                  <span className="group-hover:text-[var(--ink-heading)] transition-colors">
                    {link.label}
                  </span>
                  <span
                    className="absolute bottom-0 left-0 w-0 h-[1px] transition-all duration-500 ease-out group-hover:w-full"
                    style={{ backgroundColor: 'var(--ink-gold)' }}
                  />
                </a>
              ))}
            </nav>

            {/* Right Actions: Unique Theme Toggle + IG + Book */}
            <div className="flex items-center gap-2.5 sm:gap-3.5">
              <ThemeToggle theme={theme} onToggle={onToggleTheme} compact={scrolled} />

              <a
                href={STUDIO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                data-cursor="IG"
                style={{ color: 'var(--ink-secondary)' }}
                className="hidden sm:flex w-9 h-9 rounded-full items-center justify-center hover:text-[var(--ink-accent)] hover:bg-[var(--bg-surface)] transition-all duration-300"
              >
                <InstagramIcon className="w-[17px] h-[17px]" />
              </a>

              <MagneticButton
                onClick={() => onBook()}
                data-cursor="BOOK"
                style={{
                  backgroundColor: 'var(--btn-bg)',
                  color: 'var(--btn-fg)',
                }}
                className="hidden sm:inline-flex btn-silk px-6 py-2.5 rounded-full font-sans text-[10.5px] uppercase tracking-[0.26em] font-light hover:opacity-90 transition-all duration-300 shadow-[0_8px_24px_-10px_rgba(56,14,15,0.45)]"
              >
                Book Session
              </MagneticButton>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMenuOpen((o) => !o)}
                aria-label="Toggle Menu"
                style={{
                  borderColor: 'var(--border-strong)',
                  color: 'var(--ink-heading)',
                  backgroundColor: 'var(--bg-elevated)',
                }}
                className="lg:hidden w-10 h-10 rounded-full border flex items-center justify-center backdrop-blur-sm"
              >
                {menuOpen ? <X size={18} strokeWidth={1.4} /> : <Menu size={18} strokeWidth={1.4} />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Fullscreen Editorial Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            style={{ backgroundColor: 'var(--bg)' }}
            className="fixed inset-0 z-40 backdrop-blur-xl flex flex-col justify-between px-8 pt-28 pb-12 lg:hidden"
          >
            <nav className="flex flex-col gap-6">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 * idx, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    color: 'var(--ink-heading)',
                    borderColor: 'var(--border)',
                  }}
                  className="font-display text-4xl italic border-b pb-4 flex items-baseline justify-between"
                >
                  <span>{link.label}</span>
                  <span
                    style={{ color: 'var(--ink-accent)' }}
                    className="font-sans not-italic text-[11px] tracking-[0.28em]"
                  >
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="space-y-4">
              <button
                onClick={() => {
                  setMenuOpen(false)
                  onBook()
                }}
                style={{
                  backgroundColor: 'var(--btn-bg)',
                  color: 'var(--btn-fg)',
                }}
                className="w-full py-4 rounded-full font-sans text-[11px] uppercase tracking-[0.28em]"
              >
                Book Your Session
              </button>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    borderColor: 'var(--border-strong)',
                    color: 'var(--ink-heading)',
                  }}
                  className="flex items-center justify-center gap-2 py-3 rounded-full border text-[11px] uppercase tracking-[0.2em]"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5 opacity-80" />
                  WhatsApp
                </a>
                <a
                  href={STUDIO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    borderColor: 'var(--border-strong)',
                    color: 'var(--ink-heading)',
                  }}
                  className="flex items-center justify-center gap-2 py-3 rounded-full border text-[11px] uppercase tracking-[0.2em]"
                >
                  <InstagramIcon className="w-3.5 h-3.5 opacity-80" />
                  Instagram
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
