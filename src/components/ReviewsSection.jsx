import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { TESTIMONIALS } from '../data/studio'
import { SparkleIcon } from './Icons'

export function ReviewsSection({ onBook }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % TESTIMONIALS.length)
    }, 6500)
    return () => clearInterval(timer)
  }, [])

  const current = TESTIMONIALS[index]

  return (
    <section
      id="reviews"
      className="relative py-24 md:py-32 px-5 md:px-10 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{
            borderColor: 'var(--border)',
            background: `linear-gradient(145deg, var(--bg-card-top) 0%, var(--bg) 52%, var(--bg-card-bottom) 100%)`,
            boxShadow: 'var(--shadow-soft)',
          }}
          className="relative rounded-[34px] border px-7 py-16 md:px-20 md:py-20 text-center overflow-hidden transition-colors duration-500"
        >
          {/* Decorative corner hairlines */}
          <div
            className="pointer-events-none absolute top-5 left-5 w-10 h-10 border-t border-l rounded-tl-xl"
            style={{ borderColor: 'var(--border-hairline)' }}
          />
          <div
            className="pointer-events-none absolute top-5 right-5 w-10 h-10 border-t border-r rounded-tr-xl"
            style={{ borderColor: 'var(--border-hairline)' }}
          />
          <div
            className="pointer-events-none absolute bottom-5 left-5 w-10 h-10 border-b border-l rounded-bl-xl"
            style={{ borderColor: 'var(--border-hairline)' }}
          />
          <div
            className="pointer-events-none absolute bottom-5 right-5 w-10 h-10 border-b border-r rounded-br-xl"
            style={{ borderColor: 'var(--border-hairline)' }}
          />

          <div
            className="inline-flex items-center gap-2.5 mb-8"
            style={{ color: 'var(--ink-accent)' }}
          >
            <SparkleIcon className="w-2.5 h-2.5" />
            <span className="font-sans text-[10px] uppercase tracking-[0.34em]">
              Client Love Notes
            </span>
            <SparkleIcon className="w-2.5 h-2.5" />
          </div>

          <div className="min-h-[190px] md:min-h-[165px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <blockquote
                  className="font-display italic text-[clamp(1.7rem,3.4vw,2.65rem)] leading-[1.3] font-light max-w-3xl mx-auto"
                  style={{ color: 'var(--ink-heading)' }}
                >
                  “{current.quote}”
                </blockquote>
                <div className="mt-7 flex flex-col items-center gap-1">
                  <span
                    className="font-sans text-[12px] uppercase tracking-[0.28em]"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    {current.author}
                  </span>
                  <span
                    className="font-display italic text-base"
                    style={{ color: 'var(--ink-accent)' }}
                  >
                    {current.set}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Selector dots */}
          <div className="mt-10 flex items-center justify-center gap-3">
            {TESTIMONIALS.map((t, i) => (
              <button
                key={t.author}
                type="button"
                aria-label={`View review by ${t.author}`}
                onClick={() => setIndex(i)}
                className="h-1.5 rounded-full transition-all duration-500"
                style={{
                  width: i === index ? '36px' : '8px',
                  backgroundColor: i === index ? 'var(--ink-accent)' : 'var(--border-strong)',
                }}
              />
            ))}
          </div>

          {/* Subtle direct invite */}
          <div
            className="mt-12 pt-8 border-t flex flex-col sm:flex-row items-center justify-center gap-4"
            style={{ borderColor: 'var(--border)' }}
          >
            <span
              className="font-sans font-light text-[13.5px]"
              style={{ color: 'var(--ink-secondary)' }}
            >
              Ready for your next effortless morning?
            </span>
            <button
              onClick={() => onBook()}
              data-cursor="BOOK"
              style={{
                backgroundColor: 'var(--btn-bg)',
                color: 'var(--btn-fg)',
              }}
              className="btn-silk px-6 py-2.5 rounded-full font-sans text-[10px] uppercase tracking-[0.26em] hover:opacity-90 transition-opacity"
            >
              Book With Savia Secrets
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
