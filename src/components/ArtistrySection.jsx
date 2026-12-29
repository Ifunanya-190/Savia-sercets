import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Feather, Eye, HeartHandshake } from 'lucide-react'
import { ATELIER_IMAGE, CRAFT_IMAGE, STUDIO } from '../data/studio'
import { SSMonogram } from './SaviaLogo'
import { EditorialPhoto } from './EditorialPhoto'

const PILLARS = [
  {
    icon: Eye,
    num: '01',
    title: 'Bespoke Eye Mapping',
    text: 'No cookie-cutter templates. We study your bone structure, lid crease, and natural growth pattern before placing a single fibre.',
  },
  {
    icon: Feather,
    num: '02',
    title: 'Cashmere-Light Silk',
    text: 'Ultra-supple, cruelty-free PBT fibres paired with low-fume sensitive adhesive so your lashes feel effortlessly bare from day one.',
  },
  {
    icon: HeartHandshake,
    num: '03',
    title: 'Unhurried Calm',
    text: 'One client at a time inside a quiet, softly scented private suite. Slip under a warm blanket, rest your eyes, and wake up luminous.',
  },
]

export function ArtistrySection({ onBook, theme }) {
  const isBurgundy = theme === 'burgundy'
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const frontY = useTransform(scrollYProgress, [0, 1], ['28px', '-28px'])
  const backY = useTransform(scrollYProgress, [0, 1], ['-18px', '22px'])

  return (
    <section
      id="artistry"
      ref={ref}
      className="relative py-24 md:py-36 border-y overflow-hidden transition-colors duration-500"
      style={{
        backgroundColor: 'var(--bg-surface-alt)',
        borderColor: 'var(--border)',
      }}
    >
      {/* Watermark SS monogram softly floating in background */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-16 top-14 ${
          isBurgundy ? 'opacity-[0.06]' : 'opacity-[0.045]'
        }`}
      >
        <SSMonogram
          className="w-[460px] h-[380px]"
          color={isBurgundy ? '#FAF5F0' : '#380E0F'}
          accent={isBurgundy ? '#DAB991' : '#B58A63'}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
          {/* ── LEFT: Layered Editorial Photography Collage ── */}
          <div className="lg:col-span-6 relative pb-12 sm:pb-16">
            <motion.div
              style={{
                y: backY,
                borderColor: 'var(--border)',
                boxShadow: 'var(--shadow-soft)',
              }}
              className="w-[82%] aspect-[4/5] rounded-t-full rounded-b-[20px] overflow-hidden border"
            >
              <EditorialPhoto
                src={ATELIER_IMAGE}
                alt="Luxury eyelash extension trays and precision rose-gold tweezers"
                label="The Ritual"
                sublabel="Precision Tools"
                tone={isBurgundy ? '#4E181A' : '#E8D9CE'}
                dark={isBurgundy}
                imgClassName="editorial-image-warm"
              />
            </motion.div>

            <motion.div
              style={{
                y: frontY,
                borderColor: 'var(--bg)',
                boxShadow: 'var(--shadow-float)',
              }}
              className="absolute right-0 bottom-0 w-[56%] aspect-[4/5] rounded-[20px] overflow-hidden border-[6px]"
            >
              <EditorialPhoto
                src={CRAFT_IMAGE}
                alt="Precision lash artistry close-up at Savia Secrets"
                label="Artistry"
                sublabel="1:1 Care"
                tone={isBurgundy ? '#431315' : '#E1CEC4'}
                dark={isBurgundy}
                imgClassName="editorial-image-warm"
              />
            </motion.div>

            {/* Delicate signature caption card */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border)',
                boxShadow: 'var(--shadow-float)',
              }}
              className="hidden sm:block absolute left-4 bottom-8 z-20 backdrop-blur-md border rounded-2xl px-5 py-4 max-w-[225px]"
            >
              <p
                className="font-display italic text-xl leading-snug"
                style={{ color: 'var(--ink-heading)' }}
              >
                “Lashes should whisper luxury, never shout it.”
              </p>
              <p
                className="mt-2 font-sans text-[9.5px] uppercase tracking-[0.28em]"
                style={{ color: 'var(--ink-accent)' }}
              >
                — {STUDIO.name}
              </p>
            </motion.div>
          </div>

          {/* ── RIGHT: Story & Craftsmanship Pillars ── */}
          <div className="lg:col-span-6">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              className="font-sans text-[10.5px] uppercase tracking-[0.34em] mb-4"
              style={{ color: 'var(--ink-accent)' }}
            >
              The SS Philosophy
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[clamp(2.5rem,4.6vw,4.1rem)] leading-[1] font-light"
              style={{ color: 'var(--ink-heading)' }}
            >
              Intimate artistry,{' '}
              <span className="italic" style={{ color: 'var(--ink-accent)' }}>
                never rushed.
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.85, delay: 0.1 }}
              className="mt-6 font-sans font-light text-[15px] leading-[1.82]"
              style={{ color: 'var(--ink-secondary)' }}
            >
              Every set leaving the {STUDIO.name} chair is crafted with obsessive attention to
              symmetry, natural lash health, and soft feminine movement — so you look quietly
              put-together from your morning coffee to midnight candlelight.
            </motion.p>

            {/* Pillars */}
            <div
              className="mt-10 divide-y border-y"
              style={{
                borderColor: 'var(--border)',
              }}
            >
              {PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon
                return (
                  <motion.div
                    key={pillar.num}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                    style={{ borderColor: 'var(--border)' }}
                    className="py-6 flex gap-5 group"
                  >
                    <div
                      className="shrink-0 w-11 h-11 rounded-full border flex items-center justify-center transition-all duration-400 group-hover:bg-[var(--btn-bg)] group-hover:text-[var(--btn-fg)]"
                      style={{
                        borderColor: 'var(--border-strong)',
                        backgroundColor: 'var(--bg-surface)',
                        color: 'var(--ink-accent)',
                      }}
                    >
                      <Icon className="w-[18px] h-[18px]" strokeWidth={1.35} />
                    </div>
                    <div>
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-editorial text-sm" style={{ color: 'var(--ink-gold)' }}>
                          {pillar.num}
                        </span>
                        <h3
                          className="font-display text-2xl font-normal"
                          style={{ color: 'var(--ink-heading)' }}
                        >
                          {pillar.title}
                        </h3>
                      </div>
                      <p
                        className="mt-1.5 font-sans font-light text-[14px] leading-[1.7]"
                        style={{ color: 'var(--ink-secondary)' }}
                      >
                        {pillar.text}
                      </p>
                    </div>
                  </motion.div>
                )
              })}
            </div>

            <div className="mt-9">
              <button
                onClick={() => onBook()}
                data-cursor="BOOK"
                style={{
                  color: 'var(--ink-heading)',
                  borderColor: 'var(--ink-accent)',
                }}
                className="inline-flex items-center gap-3 font-sans text-[11px] uppercase tracking-[0.3em] border-b pb-2 hover:opacity-75 transition-opacity"
              >
                <span>Reserve Your Private Session</span>
                <span>→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
