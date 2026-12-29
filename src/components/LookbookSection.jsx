import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ArrowUpRight } from 'lucide-react'
import { GALLERY_STRIP, STUDIO } from '../data/studio'
import { InstagramIcon } from './Icons'
import { EditorialPhoto } from './EditorialPhoto'

export function LookbookSection({ theme }) {
  const isBurgundy = theme === 'burgundy'
  const [selected, setSelected] = useState(null)

  return (
    <section id="lookbook" className="relative py-24 md:py-36 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-16">
          <div>
            <p
              className="font-sans text-[10.5px] uppercase tracking-[0.34em] mb-4"
              style={{ color: 'var(--ink-accent)' }}
            >
              Recent Work · Lookbook
            </p>
            <h2
              className="font-display text-[clamp(2.6rem,5vw,4.3rem)] leading-[0.98] font-light"
              style={{ color: 'var(--ink-heading)' }}
            >
              Seen on our{' '}
              <span className="italic" style={{ color: 'var(--ink-accent)' }}>
                chair
              </span>
            </h2>
          </div>

          <a
            href={STUDIO.instagramUrl}
            target="_blank"
            rel="noreferrer"
            data-cursor="IG"
            style={{
              borderColor: 'var(--border-strong)',
              color: 'var(--ink-heading)',
            }}
            className="inline-flex items-center gap-3 self-start md:self-auto px-6 py-3 rounded-full border font-sans text-[10.5px] uppercase tracking-[0.26em] hover:bg-[var(--btn-bg)] hover:text-[var(--btn-fg)] transition-all duration-300"
          >
            <InstagramIcon className="w-4 h-4" />
            <span>@{STUDIO.instagramHandle}</span>
            <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.4} />
          </a>
        </div>

        {/* Staggered Editorial Masonry Strip */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {GALLERY_STRIP.map((item, idx) => (
            <motion.button
              key={item.title}
              type="button"
              onClick={() => setSelected(item)}
              data-cursor="OPEN"
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.8, delay: (idx % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              style={{ borderColor: 'var(--border)' }}
              className={`group relative overflow-hidden rounded-[20px] border text-left focus:outline-none ${
                idx % 2 === 1 ? 'aspect-[4/5] md:translate-y-8' : 'aspect-[4/5]'
              }`}
            >
              <EditorialPhoto
                src={item.image}
                alt={item.title}
                label={item.title}
                sublabel={item.tag}
                tone={isBurgundy ? '#4B1618' : '#E5D4C9'}
                dark={isBurgundy}
                imgClassName="editorial-image-warm group-hover:scale-108"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#260809]/62 via-transparent to-transparent opacity-65 group-hover:opacity-92 transition-opacity duration-500" />
              <div className="absolute bottom-4 left-4 right-4 text-[#FAF5F0] transform translate-y-1 group-hover:translate-y-0 transition-transform duration-500">
                <p className="font-sans text-[9px] uppercase tracking-[0.28em] text-[#F1DACE]">
                  {item.tag}
                </p>
                <p className="font-display italic text-xl md:text-2xl leading-tight mt-0.5">
                  {item.title}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[120] bg-[#210607]/90 backdrop-blur-lg flex items-center justify-center p-5 md:p-10"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close preview"
              className="absolute top-6 right-6 w-11 h-11 rounded-full border border-[#FAF5F0]/30 text-[#FAF5F0] flex items-center justify-center hover:bg-[#FAF5F0] hover:text-[#380E0F] transition-colors"
            >
              <X className="w-5 h-5" strokeWidth={1.4} />
            </button>

            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 18 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 12 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-xl w-full"
            >
              <div className="aspect-[4/5] rounded-[24px] overflow-hidden border border-[#DAB991]/30 shadow-2xl bg-[#380E0F]">
                <EditorialPhoto
                  src={selected.image}
                  alt={selected.title}
                  label={selected.title}
                  sublabel={selected.tag}
                  tone="#4A1719"
                  dark
                />
              </div>
              <div className="mt-5 flex items-center justify-between text-[#FAF5F0]">
                <div>
                  <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-[#DAB991]">
                    {selected.tag}
                  </p>
                  <p className="font-display italic text-3xl">{selected.title}</p>
                </div>
                <a
                  href={STUDIO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[#FAF5F0]/85 hover:text-[#DAB991] transition-colors"
                >
                  <InstagramIcon className="w-4 h-4" />
                  See More
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
