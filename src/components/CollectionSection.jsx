import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Clock, Sparkles } from 'lucide-react'
import { LASH_STYLES } from '../data/studio'
import { EditorialPhoto } from './EditorialPhoto'

function DensityDots({ value, label }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span
        className="font-sans text-[9.5px] uppercase tracking-[0.22em]"
        style={{ color: 'var(--ink-muted)' }}
      >
        {label}
      </span>
      <div className="flex items-center gap-1.5">
        {[1, 2, 3, 4, 5].map((n) => (
          <span
            key={n}
            className="h-[5px] rounded-full transition-all duration-500"
            style={{
              width: n <= value ? '14px' : '6px',
              backgroundColor: n <= value ? 'var(--ink-accent)' : 'var(--border-strong)',
            }}
          />
        ))}
      </div>
    </div>
  )
}

export function CollectionSection({ onSelectStyle, theme }) {
  const isBurgundy = theme === 'burgundy'
  const [activeId, setActiveId] = useState(LASH_STYLES[1].id)
  const activeStyle = LASH_STYLES.find((s) => s.id === activeId) || LASH_STYLES[0]

  return (
    <section id="collection" className="relative py-24 md:py-36 overflow-hidden">
      {/* Subtle warm radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-[-12%] w-[480px] h-[480px] rounded-full blur-[115px] transition-colors duration-700"
        style={{ backgroundColor: 'var(--glow-1)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 md:mb-20">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7 }}
              className="font-sans text-[10.5px] uppercase tracking-[0.34em] mb-4"
              style={{ color: 'var(--ink-accent)' }}
            >
              Signature Menu · 01 — 06
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[clamp(2.6rem,5.2vw,4.5rem)] leading-[0.98] font-light"
              style={{ color: 'var(--ink-heading)' }}
            >
              Choose your{' '}
              <span className="italic" style={{ color: 'var(--ink-accent)' }}>
                signature
              </span>{' '}
              set
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.85, delay: 0.1 }}
            className="max-w-sm font-sans font-light text-[14.5px] leading-[1.75]"
            style={{ color: 'var(--ink-secondary)' }}
          >
            From barely-there silk classics to plush, camera-ready volume. Every appointment begins
            with a bespoke eye-shape consultation.
          </motion.p>
        </div>

        {/* ── INTERACTIVE SPOTLIGHT ATELIER SELECTOR ── */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="mb-20 rounded-[28px] border backdrop-blur-sm p-5 md:p-8 lg:p-10 transition-colors duration-500"
          style={{
            borderColor: 'var(--border)',
            backgroundColor: 'var(--bg-panel)',
            boxShadow: 'var(--shadow-soft)',
          }}
        >
          {/* Animated pill tabs */}
          <div
            className="flex flex-wrap items-center gap-2 pb-7 mb-8 border-b"
            style={{ borderColor: 'var(--border)' }}
          >
            {LASH_STYLES.map((style) => {
              const isActive = style.id === activeId
              return (
                <button
                  key={style.id}
                  onClick={() => setActiveId(style.id)}
                  data-cursor="VIEW"
                  className="relative px-5 py-2.5 rounded-full font-sans text-[11px] uppercase tracking-[0.22em] transition-colors duration-300"
                  style={{
                    color: isActive ? 'var(--btn-fg)' : 'var(--ink-secondary)',
                  }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-lash-pill"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-full shadow-[0_8px_20px_-8px_rgba(56,14,15,0.45)]"
                      style={{ backgroundColor: 'var(--btn-bg)' }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    <span className="opacity-65 font-editorial text-xs">{style.index}</span>
                    {style.name}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Morphing Spotlight Preview */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStyle.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              {/* Spotlight Image */}
              <div className="lg:col-span-6">
                <div
                  className="relative aspect-[4/3] rounded-[22px] overflow-hidden group border"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <motion.div
                    key={activeStyle.image}
                    initial={{ scale: 1.07, opacity: 0.7 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full h-full"
                  >
                    <EditorialPhoto
                      src={activeStyle.image}
                      alt={activeStyle.imageAlt}
                      label={activeStyle.name}
                      sublabel={activeStyle.subtitle}
                      tone={isBurgundy ? '#4E181A' : activeStyle.tone}
                      dark={isBurgundy}
                      imgClassName="editorial-image-warm"
                    />
                  </motion.div>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#260809]/35 via-transparent to-transparent" />
                  <span
                    className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full backdrop-blur-md border font-sans text-[9.5px] uppercase tracking-[0.26em]"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      borderColor: 'var(--border)',
                      color: 'var(--ink-heading)',
                    }}
                  >
                    {activeStyle.badge}
                  </span>
                </div>
              </div>

              {/* Spotlight Editorial Details */}
              <div className="lg:col-span-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="font-editorial text-lg" style={{ color: 'var(--ink-gold)' }}>
                      No. {activeStyle.index}
                    </span>
                    <span className="w-8 h-[1px]" style={{ backgroundColor: 'var(--border-strong)' }} />
                    <span
                      className="font-sans text-[10px] uppercase tracking-[0.3em]"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      {activeStyle.category} Finish
                    </span>
                  </div>

                  <h3
                    className="font-display text-4xl md:text-5xl font-light leading-tight"
                    style={{ color: 'var(--ink-heading)' }}
                  >
                    {activeStyle.name}{' '}
                    <span
                      className="italic text-3xl md:text-4xl block sm:inline"
                      style={{ color: 'var(--ink-accent)' }}
                    >
                      — {activeStyle.subtitle}
                    </span>
                  </h3>

                  <p
                    className="mt-5 font-sans font-light text-[15px] leading-[1.8]"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    {activeStyle.description}
                  </p>

                  <p
                    className="mt-4 font-display italic text-[17px]"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    “Ideal for: {activeStyle.idealFor}”
                  </p>

                  {/* Hairline Metrics */}
                  <div
                    className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <div className="space-y-3">
                      <DensityDots value={activeStyle.density} label="Fullness" />
                      <DensityDots value={activeStyle.drama} label="Drama" />
                    </div>
                    <div
                      className="flex sm:flex-col justify-between sm:justify-center gap-2 sm:pl-6 sm:border-l"
                      style={{ borderColor: 'var(--border)' }}
                    >
                      <div
                        className="flex items-center gap-2 text-[12px] font-light"
                        style={{ color: 'var(--ink-secondary)' }}
                      >
                        <Clock className="w-3.5 h-3.5" style={{ color: 'var(--ink-gold)' }} strokeWidth={1.5} />
                        <span>{activeStyle.duration} session</span>
                      </div>
                      <div
                        className="flex items-center gap-2 text-[12px] font-light"
                        style={{ color: 'var(--ink-secondary)' }}
                      >
                        <Sparkles className="w-3.5 h-3.5" style={{ color: 'var(--ink-accent)' }} strokeWidth={1.5} />
                        <span>{activeStyle.retention} retention</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Price + CTA Row */}
                <div
                  className="mt-8 pt-6 border-t flex flex-wrap items-center justify-between gap-5"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <div className="flex items-baseline gap-4">
                    <div>
                      <span
                        className="block font-sans text-[9.5px] uppercase tracking-[0.26em]"
                        style={{ color: 'var(--ink-muted)' }}
                      >
                        Full Set
                      </span>
                      <span className="font-editorial text-3xl" style={{ color: 'var(--ink-heading)' }}>
                        {activeStyle.price}
                      </span>
                    </div>
                    <div className="w-[1px] h-7" style={{ backgroundColor: 'var(--border)' }} />
                    <div>
                      <span
                        className="block font-sans text-[9.5px] uppercase tracking-[0.26em]"
                        style={{ color: 'var(--ink-muted)' }}
                      >
                        2–3 Wk Infill
                      </span>
                      <span className="font-editorial text-2xl" style={{ color: 'var(--ink-secondary)' }}>
                        {activeStyle.infillPrice}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => onSelectStyle(activeStyle)}
                    data-cursor="BOOK"
                    style={{
                      backgroundColor: 'var(--btn-bg)',
                      color: 'var(--btn-fg)',
                    }}
                    className="btn-silk inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-sans text-[10.5px] uppercase tracking-[0.26em] font-light hover:opacity-90 transition-all duration-300"
                  >
                    <span>Book {activeStyle.name}</span>
                    <ArrowUpRight className="w-4 h-4" strokeWidth={1.4} />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* ── ALL STYLES VISUAL EDITORIAL GRID ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 md:gap-8">
          {LASH_STYLES.map((style, idx) => (
            <motion.article
              key={style.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.85, delay: (idx % 3) * 0.09, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => {
                setActiveId(style.id)
                onSelectStyle(style)
              }}
              data-cursor="BOOK"
              className="group cursor-pointer flex flex-col"
            >
              <div
                className="relative aspect-[4/5] rounded-[22px] overflow-hidden mb-5 border"
                style={{ borderColor: 'var(--border)' }}
              >
                <EditorialPhoto
                  src={style.image}
                  alt={style.imageAlt}
                  label={style.name}
                  sublabel={style.subtitle}
                  tone={isBurgundy ? '#4C1719' : style.tone}
                  dark={isBurgundy}
                  imgClassName="editorial-image-warm group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#260809]/60 via-[#260809]/8 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-500" />

                <span className="absolute top-4 left-4 w-9 h-9 rounded-full bg-[#FAF5F0]/90 backdrop-blur-sm flex items-center justify-center font-editorial text-sm text-[#380E0F]">
                  {style.index}
                </span>

                <span className="absolute top-4 right-4 px-3.5 py-1.5 rounded-full bg-[#380E0F]/84 backdrop-blur-sm font-sans text-[11px] tracking-[0.14em] text-[#FAF5F0] font-light">
                  {style.price}
                </span>

                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-[#FAF5F0]">
                  <div>
                    <p className="font-sans text-[9.5px] uppercase tracking-[0.28em] text-[#F1DACE] mb-1">
                      {style.duration} · {style.retention}
                    </p>
                    <h3 className="font-display text-3xl font-light leading-none">
                      {style.name}
                    </h3>
                  </div>
                  <span className="w-10 h-10 rounded-full border border-[#FAF5F0]/55 flex items-center justify-center bg-[#FAF5F0]/15 backdrop-blur-sm transform translate-y-1 group-hover:translate-y-0 group-hover:bg-[#FAF5F0] group-hover:text-[#380E0F] transition-all duration-400">
                    <ArrowUpRight className="w-4 h-4" strokeWidth={1.4} />
                  </span>
                </div>
              </div>

              <div className="flex items-baseline justify-between gap-2 px-1">
                <p
                  className="font-display italic text-[19px]"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {style.subtitle}
                </p>
                <span
                  className="font-sans text-[10px] uppercase tracking-[0.24em] group-hover:translate-x-0.5 transition-transform"
                  style={{ color: 'var(--ink-accent)' }}
                >
                  Reserve →
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
