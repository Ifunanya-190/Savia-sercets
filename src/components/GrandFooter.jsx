import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUp, ArrowUpRight, MapPin, Clock } from 'lucide-react'
import { SSMonogram, SSRotatingSeal, SaviaWordmark } from './SaviaLogo'
import { MagneticButton } from './MagneticButton'
import { InstagramIcon, SparkleIcon, WhatsAppIcon } from './Icons'
import { LASH_STYLES, STUDIO, getWhatsAppUrl } from '../data/studio'

export function GrandFooter({ onBook, onSelectStyle }) {
  const footerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end'],
  })

  const wordmarkY = useTransform(scrollYProgress, [0, 1], ['34px', '0px'])
  const wordmarkScale = useTransform(scrollYProgress, [0, 1], [0.95, 1])
  const sealRotate = useTransform(scrollYProgress, [0, 1], [-40, 35])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer
      ref={footerRef}
      className="relative mt-16 md:mt-24 text-[#FAF5F0] overflow-hidden transition-colors duration-500"
      style={{ backgroundColor: 'var(--bg-footer)' }}
    >
      {/* Dramatic Curved Silk Dome Entry Horizon (seamlessly matches light OR burgundy page above!) */}
      <div
        aria-hidden="true"
        className="relative w-full h-16 md:h-24 overflow-hidden transition-colors duration-500"
        style={{ backgroundColor: 'var(--bg)' }}
      >
        <div
          className="absolute -bottom-[175%] left-1/2 -translate-x-1/2 w-[155%] h-[260%] rounded-[100%] border-t border-[#DAB991]/35 transition-colors duration-500"
          style={{ backgroundColor: 'var(--bg-footer)' }}
        />
      </div>

      {/* Floating Rotating SS Wax Seal straddling the horizon */}
      <motion.div
        style={{ rotate: sealRotate }}
        className="relative z-20 -mt-14 md:-mt-16 flex justify-center"
      >
        <button
          type="button"
          onClick={() => onBook()}
          data-cursor="BOOK"
          aria-label="Book session with Savia Secrets"
          className="rounded-full p-1.5 border border-[#DAB991]/40 shadow-[0_18px_50px_-10px_rgba(0,0,0,0.65)] hover:scale-105 transition-transform duration-500"
          style={{ backgroundColor: 'var(--bg-footer)' }}
        >
          <SSRotatingSeal size={118} dark id="footer-seal-path" />
        </button>
      </motion.div>

      {/* Ambient Celestial Wine Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-1/2 -translate-x-1/2 w-[820px] h-[360px] rounded-full bg-[#8B2B30]/24 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-[-10%] w-[440px] h-[440px] rounded-full bg-[#DAB991]/10 blur-[125px]"
      />

      {/* Delicate twinkling sparkles */}
      <SparkleIcon className="pointer-events-none hidden md:block absolute top-40 left-[12%] w-3 h-3 text-[#DAB991]/50 animate-soft-pulse" />
      <SparkleIcon className="pointer-events-none hidden md:block absolute top-56 right-[14%] w-2.5 h-2.5 text-[#E8C9B8]/45 animate-soft-pulse" />
      <SparkleIcon className="pointer-events-none hidden md:block absolute bottom-52 left-[18%] w-2 h-2 text-[#DAB991]/40 animate-soft-pulse" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-10 pt-10 pb-10">
        {/* ── ACT I: Grand Editorial Invitation ── */}
        <div className="text-center max-w-3xl mx-auto pb-16 md:pb-24 border-b border-[#FAF5F0]/12">
          <p className="font-sans text-[10px] uppercase tracking-[0.38em] text-[#DAB991] mb-5">
            Private Reservations · Direct Concierge
          </p>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[clamp(2.8rem,6.5vw,5.4rem)] leading-[0.95] font-light text-[#FAF5F0]"
          >
            Your chair is waiting —{' '}
            <span className="italic text-[#E8B8B2] block sm:inline">shall we begin?</span>
          </motion.h2>

          <p className="mt-6 font-sans font-light text-[14.5px] md:text-[15.5px] leading-[1.75] text-[#DEC9BF] max-w-lg mx-auto">
            Message {STUDIO.name} directly on WhatsApp or Instagram to check this week’s openings,
            ask about eye mapping, or lock in your next signature set.
          </p>

          {/* Direct Dual Channel Concierge Pills */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton
              as="a"
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
              data-cursor="CHAT"
              className="btn-silk inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#FAF5F0] text-[#380E0F] font-sans text-[11px] uppercase tracking-[0.26em] hover:bg-[#EEDAD0] transition-colors shadow-[0_18px_40px_-14px_rgba(0,0,0,0.55)]"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#380E0F]" />
              <span>Chat on WhatsApp</span>
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
            </MagneticButton>

            <MagneticButton
              as="a"
              href={STUDIO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              data-cursor="IG"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full border border-[#DAB991]/48 text-[#FAF5F0] font-sans text-[11px] uppercase tracking-[0.26em] hover:bg-[#FAF5F0]/10 hover:border-[#DAB991] transition-all"
            >
              <InstagramIcon className="w-4 h-4 text-[#E8B8B2]" />
              <span>@{STUDIO.instagramHandle}</span>
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
            </MagneticButton>
          </div>
        </div>

        {/* ── ACT II: Atelier Directory Grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 py-14 md:py-16 border-b border-[#FAF5F0]/12">
          {/* Brand Column with SS Monogram */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3.5">
              <SSMonogram className="w-14 h-12" color="#FAF5F0" accent="#DAB991" />
              <SaviaWordmark variant="wordmark" lightInk className="h-9 w-auto" />
            </div>
            <p className="font-sans font-light text-[13.5px] leading-[1.78] text-[#D1BBB2] max-w-xs">
              Soft, custom-mapped lash artistry designed to honour your natural beauty and
              bring calm luxury to your routine.
            </p>
          </div>

          {/* Signature Menu Links */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-[10px] uppercase tracking-[0.32em] text-[#DAB991] mb-5">
              Signature Sets
            </h3>
            <ul className="space-y-3">
              {LASH_STYLES.slice(0, 5).map((style) => (
                <li key={style.id}>
                  <button
                    type="button"
                    onClick={() => onSelectStyle(style)}
                    className="group inline-flex items-center gap-2 font-sans font-light text-[13.5px] text-[#E4D3CB] hover:text-[#FAF5F0] transition-colors"
                  >
                    <span className="font-editorial text-xs text-[#DAB991]/75 group-hover:text-[#E8B8B2]">
                      {style.index}
                    </span>
                    <span>{style.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio Details */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-[10px] uppercase tracking-[0.32em] text-[#DAB991] mb-5">
              The Salon
            </h3>
            <div className="space-y-4 font-sans font-light text-[13.5px] text-[#E4D3CB]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#DAB991] shrink-0 mt-0.5" strokeWidth={1.35} />
                <div>
                  <p>{STUDIO.city}</p>
                  <p className="text-[#BCA298] text-[12.5px]">{STUDIO.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#DAB991] shrink-0 mt-0.5" strokeWidth={1.35} />
                <div>
                  <p>{STUDIO.hours}</p>
                  <p className="text-[#BCA298] italic font-display text-sm">
                    {STUDIO.hoursNote}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Back to Top & Quick Direct Line */}
          <div className="lg:col-span-2 flex sm:flex-col justify-between sm:items-end gap-6">
            <button
              type="button"
              onClick={scrollToTop}
              data-cursor="TOP"
              aria-label="Back to top"
              className="group w-14 h-14 rounded-full border border-[#DAB991]/42 flex items-center justify-center text-[#FAF5F0] hover:bg-[#FAF5F0] hover:text-[#380E0F] transition-all duration-500"
            >
              <ArrowUp
                className="w-5 h-5 group-hover:-translate-y-1 transition-transform duration-300"
                strokeWidth={1.35}
              />
            </button>
            <div className="sm:text-right">
              <p className="font-sans text-[10px] uppercase tracking-[0.26em] text-[#BCA298]">
                Direct Line
              </p>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                className="font-editorial text-lg text-[#FAF5F0] hover:text-[#E8B8B2] transition-colors"
              >
                {STUDIO.whatsappDisplay}
              </a>
            </div>
          </div>
        </div>

        {/* ── ACT III: Giant Monumental OFFICIAL Savia Secrets Logo Finale ── */}
        <motion.div
          style={{ y: wordmarkY, scale: wordmarkScale }}
          className="relative py-12 md:py-16 flex flex-col items-center justify-center select-none"
        >
          <SaviaWordmark
            variant="full"
            lightInk
            className="w-full max-w-4xl h-auto opacity-95 drop-shadow-[0_12px_40px_rgba(218,185,145,0.12)]"
          />
          <div className="mx-auto mt-6 w-48 h-[1px] bg-gradient-to-r from-transparent via-[#DAB991]/70 to-transparent" />
        </motion.div>

        {/* Bottom Fine Print */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 font-sans text-[10.5px] uppercase tracking-[0.24em] text-[#B89E94]">
          <p>© {new Date().getFullYear()} {STUDIO.name} · SS</p>
          <div className="flex items-center gap-6">
            <a href="#collection" className="hover:text-[#FAF5F0] transition-colors">
              Menu
            </a>
            <a href="#artistry" className="hover:text-[#FAF5F0] transition-colors">
              Artistry
            </a>
            <a href="#lookbook" className="hover:text-[#FAF5F0] transition-colors">
              Lookbook
            </a>
            <button
              type="button"
              onClick={() => onBook()}
              className="text-[#E8B8B2] hover:text-[#FAF5F0] transition-colors"
            >
              Book
            </button>
          </div>
          <p className="font-display italic normal-case tracking-normal text-[14px] text-[#CFB5AA]">
            Crafted for quiet confidence.
          </p>
        </div>
      </div>
    </footer>
  )
}
