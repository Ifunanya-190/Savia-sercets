import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Calendar } from 'lucide-react'
import { WhatsAppIcon } from './Icons'
import { getWhatsAppUrl } from '../data/studio'

export function FloatingConcierge({ onBook, theme }) {
  const isBurgundy = theme === 'burgundy'
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 560)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.94 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-5 right-5 z-40 flex items-center gap-2 p-1.5 rounded-full backdrop-blur-xl border shadow-[0_18px_42px_-12px_rgba(20,4,5,0.55)]"
          style={{
            backgroundColor: isBurgundy ? 'rgba(38, 8, 9, 0.94)' : 'rgba(56, 14, 15, 0.94)',
            borderColor: 'rgba(218, 185, 145, 0.35)',
          }}
        >
          <button
            type="button"
            onClick={() => onBook()}
            data-cursor="BOOK"
            className="inline-flex items-center gap-2 pl-4 pr-3.5 py-2 rounded-full text-[#FAF5F0] font-sans text-[10.5px] uppercase tracking-[0.22em] hover:bg-[#FAF5F0]/10 transition-colors"
          >
            <Calendar className="w-3.5 h-3.5 text-[#DAB991]" strokeWidth={1.5} />
            <span className="hidden sm:inline">Book</span>
          </button>

          <div className="w-[1px] h-5 bg-[#FAF5F0]/15" />

          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noreferrer"
            data-cursor="CHAT"
            aria-label="Message on WhatsApp"
            className="w-9 h-9 rounded-full bg-[#FAF5F0] text-[#380E0F] flex items-center justify-center hover:bg-[#E8D0C6] transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4 text-[#380E0F]" />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
