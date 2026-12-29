import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDownRight } from 'lucide-react'
import { SSRotatingSeal } from './SaviaLogo'
import { MagneticButton } from './MagneticButton'
import { InstagramIcon, WhatsAppIcon } from './Icons'
import { HERO_IMAGE, STUDIO, getWhatsAppUrl } from '../data/studio'
import { EditorialPhoto } from './EditorialPhoto'

const maskReveal = {
  hidden: { y: '108%', opacity: 0.4 },
  visible: (i = 0) => ({
    y: '0%',
    opacity: 1,
    transition: {
      duration: 1.05,
      delay: 2.05 + i * 0.11,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
}

export function HeroSection({ onBook, theme }) {
  const isBurgundy = theme === 'burgundy'
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12])
  const sealRotate = useTransform(scrollYProgress, [0, 1], [0, 65])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-8%'])

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-[100svh] flex items-center pt-28 pb-16 md:pt-32 md:pb-24 overflow-hidden"
    >
      {/* Subtle organic ambiance matching Ivory OR Velvet Burgundy */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-[540px] h-[540px] rounded-full blur-[120px] transition-colors duration-700"
        style={{ backgroundColor: 'var(--glow-1)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-32 w-[440px] h-[440px] rounded-full blur-[110px] transition-colors duration-700"
        style={{ backgroundColor: 'var(--glow-2)' }}
      />

      {/* Delicate architectural vertical hairline */}
      <div
        aria-hidden="true"
        className="hidden lg:block pointer-events-none absolute top-0 bottom-0 left-[50%] w-[1px] opacity-40"
        style={{ backgroundColor: 'var(--border-strong)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* ── LEFT: Couture Editorial Typography (City badge removed per request) ── */}
          <motion.div
            style={{ y: textY }}
            className="lg:col-span-6 order-2 lg:order-1 flex flex-col items-start"
          >
            {/* Kinetic Display Headline */}
            <h1
              className="font-display text-[clamp(3.2rem,6.8vw,5.8rem)] leading-[0.94] tracking-[-0.02em] font-light"
              style={{ color: 'var(--ink-heading)' }}
            >
              <span className="block overflow-hidden pb-1">
                <motion.span
                  custom={0}
                  variants={maskReveal}
                  initial="hidden"
                  animate="visible"
                  className="block"
                >
                  Softly framed
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-2">
                <motion.span
                  custom={1}
                  variants={maskReveal}
                  initial="hidden"
                  animate="visible"
                  className="block italic font-light"
                  style={{ color: 'var(--ink-accent)' }}
                >
                  unforgettable
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1">
                <motion.span
                  custom={2}
                  variants={maskReveal}
                  initial="hidden"
                  animate="visible"
                  className="block"
                >
                  lashes.
                </motion.span>
              </span>
            </h1>

            {/* Exact requested subtitle with Savia Secrets */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 2.45, ease: [0.22, 1, 0.36, 1] }}
              style={{ color: 'var(--ink-secondary)' }}
              className="mt-7 max-w-md font-sans font-light text-[15px] md:text-[16px] leading-[1.75]"
            >
              Custom-mapped Classic, Hybrid, Wispy &amp; Russian Volume extensions crafted
              one lash at a time by{' '}
              <span style={{ color: 'var(--ink-heading)' }} className="font-normal">
                {STUDIO.name}
              </span>{' '}
              — designed to feel weightless, romantic, and unmistakably yours.
            </motion.p>

            {/* Primary CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 2.6, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                onClick={() => onBook()}
                data-cursor="BOOK"
                style={{
                  backgroundColor: 'var(--btn-bg)',
                  color: 'var(--btn-fg)',
                }}
                className="btn-silk inline-flex items-center gap-3 px-8 py-4 rounded-full font-sans text-[11px] uppercase tracking-[0.28em] font-light shadow-[0_18px_40px_-14px_rgba(35,10,12,0.45)] hover:opacity-92 transition-all"
              >
                <WhatsAppIcon className="w-4 h-4 opacity-85" />
                <span>Reserve Your Set</span>
              </MagneticButton>

              <MagneticButton
                as="a"
                href="#collection"
                data-cursor="VIEW"
                style={{
                  borderColor: 'var(--border-strong)',
                  color: 'var(--ink-heading)',
                }}
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full border font-sans text-[11px] uppercase tracking-[0.26em] hover:bg-[var(--bg-surface)] transition-all"
              >
                <span>Explore Styles</span>
                <ArrowDownRight
                  className="w-4 h-4"
                  style={{ color: 'var(--ink-accent)' }}
                  strokeWidth={1.5}
                />
              </MagneticButton>
            </motion.div>

            {/* Quiet Luxury Social Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 2.75 }}
              style={{ borderColor: 'var(--border)' }}
              className="mt-12 pt-7 border-t w-full max-w-md flex items-center justify-between gap-4"
            >
              <div className="flex flex-col">
                <span className="font-editorial text-2xl" style={{ color: 'var(--ink-heading)' }}>
                  100%
                </span>
                <span
                  className="font-sans text-[10px] uppercase tracking-[0.24em]"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  Custom Eye Mapped
                </span>
              </div>
              <div className="w-[1px] h-8" style={{ backgroundColor: 'var(--border)' }} />
              <div className="flex flex-col">
                <span className="font-editorial text-2xl" style={{ color: 'var(--ink-heading)' }}>
                  3–5 wks
                </span>
                <span
                  className="font-sans text-[10px] uppercase tracking-[0.24em]"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  Silky Retention
                </span>
              </div>
              <div className="w-[1px] h-8" style={{ backgroundColor: 'var(--border)' }} />
              <div className="flex items-center gap-2.5">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="CHAT"
                  aria-label="WhatsApp"
                  style={{
                    borderColor: 'var(--border-strong)',
                    color: 'var(--ink-heading)',
                  }}
                  className="w-9 h-9 rounded-full border flex items-center justify-center hover:bg-[var(--btn-bg)] hover:text-[var(--btn-fg)] transition-all"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                </a>
                <a
                  href={STUDIO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="IG"
                  aria-label="Instagram"
                  style={{
                    borderColor: 'var(--border-strong)',
                    color: 'var(--ink-heading)',
                  }}
                  className="w-9 h-9 rounded-full border flex items-center justify-center hover:bg-[var(--btn-bg)] hover:text-[var(--btn-fg)] transition-all"
                >
                  <InstagramIcon className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* ── RIGHT: Arched Editorial Portrait Frame ── */}
          <div className="lg:col-span-6 order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[440px] lg:max-w-[490px]">
              {/* Subtle double hairline offset arch behind */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, delay: 2.15, ease: [0.22, 1, 0.36, 1] }}
                style={{ borderColor: 'var(--border-hairline)' }}
                className="pointer-events-none absolute -top-4 -right-4 w-full h-full arch-frame border"
              />

              {/* Main clipped photo container */}
              <motion.div
                initial={{ clipPath: 'inset(100% 0% 0% 0% round 9999px 9999px 14px 14px)' }}
                animate={{ clipPath: 'inset(0% 0% 0% 0% round 9999px 9999px 14px 14px)' }}
                transition={{ duration: 1.25, delay: 1.95, ease: [0.22, 1, 0.36, 1] }}
                style={{ boxShadow: 'var(--shadow-soft)' }}
                className="relative aspect-[4/5] w-full arch-frame overflow-hidden bg-[#471618] group"
              >
                <motion.div style={{ y: imageY, scale: imageScale }} className="w-full h-full">
                  <EditorialPhoto
                    src={HERO_IMAGE}
                    alt="Editorial beauty portrait with eyes softly closed highlighting lush eyelashes"
                    label="The Velvet Gaze"
                    sublabel="Savia Secrets Atelier"
                    tone={isBurgundy ? '#4E181A' : '#E8D7CC'}
                    dark={isBurgundy}
                    imgClassName="editorial-image-warm"
                    loading="eager"
                  />
                </motion.div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#260809]/48 via-transparent to-[#F7ECE3]/10" />

                {/* Minimal caption anchored inside base */}
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-[#FAF5F0]">
                  <div>
                    <p className="font-sans text-[9.5px] uppercase tracking-[0.32em] text-[#F1DACE]">
                      Signature Lookbook
                    </p>
                    <p className="font-display italic text-xl md:text-2xl leading-tight">
                      The Velvet Gaze
                    </p>
                  </div>
                  <span className="font-editorial text-sm tracking-[0.2em] border border-[#FAF5F0]/45 rounded-full px-3.5 py-1 backdrop-blur-sm bg-[#380E0F]/35">
                    SS · 26
                  </span>
                </div>
              </motion.div>

              {/* Floating Rotating Wax-Seal Crest with SS Monogram */}
              <motion.div
                style={{
                  rotate: sealRotate,
                  backgroundColor: 'var(--bg-elevated)',
                  boxShadow: 'var(--shadow-float)',
                  borderColor: 'var(--border)',
                }}
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.9, delay: 2.5, ease: [0.22, 1, 0.36, 1] }}
                className="hidden sm:block absolute -left-14 bottom-12 z-20 rounded-full border backdrop-blur-md p-1"
              >
                <SSRotatingSeal size={126} dark={isBurgundy} id="hero-seal-path" />
              </motion.div>

              {/* Tiny floating booking availability whisper card */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 2.65, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: 'var(--border)',
                  boxShadow: 'var(--shadow-float)',
                }}
                className="hidden sm:flex items-center gap-3 absolute top-14 -left-10 z-20 px-4 py-2.5 rounded-full backdrop-blur-md border"
              >
                <span className="relative flex h-2 w-2">
                  <span
                    className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-60"
                    style={{ backgroundColor: 'var(--ink-accent)' }}
                  />
                  <span
                    className="relative inline-flex rounded-full h-2 w-2"
                    style={{ backgroundColor: 'var(--ink-accent)' }}
                  />
                </span>
                <span
                  className="font-sans text-[10px] uppercase tracking-[0.22em]"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  Now Booking This Week
                </span>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
