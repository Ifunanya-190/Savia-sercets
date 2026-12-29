import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Check, Copy, Calendar, Clock } from 'lucide-react'
import {
  ADD_ONS,
  LASH_STYLES,
  MAPPING_STYLES,
  STUDIO,
  getWhatsAppUrl,
} from '../data/studio'
import { SSMonogram } from './SaviaLogo'
import { InstagramIcon, WhatsAppIcon } from './Icons'

const TIME_WINDOWS = [
  'Morning · 09:00 — 12:00',
  'Midday · 12:30 — 15:30',
  'Golden Hour · 16:00 — 19:00',
]

export function BookingDrawer({ isOpen, initialStyle, onClose, theme }) {
  const isBurgundy = theme === 'burgundy'
  const [selectedId, setSelectedId] = useState(initialStyle?.id || LASH_STYLES[1].id)
  const [visitType, setVisitType] = useState('Full Set')
  const [mapping, setMapping] = useState(MAPPING_STYLES[0].label)
  const [addOns, setAddOns] = useState([])
  const [date, setDate] = useState('')
  const [timeWindow, setTimeWindow] = useState(TIME_WINDOWS[0])
  const [name, setName] = useState('')
  const [notes, setNotes] = useState('')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (initialStyle?.id) {
      setSelectedId(initialStyle.id)
    }
  }, [initialStyle])

  useEffect(() => {
    if (!isOpen) return
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = originalOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [isOpen, onClose])

  const selectedStyle = LASH_STYLES.find((s) => s.id === selectedId) || LASH_STYLES[1]

  const toggleAddOn = (id) => {
    setAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const chosenAddOnLabels = ADD_ONS.filter((a) => addOns.includes(a.id)).map(
    (a) => `${a.label} (${a.price})`
  )

  const displayPrice =
    visitType === 'Full Set' ? selectedStyle.price : selectedStyle.infillPrice

  const formattedMessage = [
    `Hello ${STUDIO.name}! ✨`,
    `I would love to book a lash appointment at your salon.`,
    ``,
    `• Name: ${name.trim() || 'Guest'}`,
    `• Set: ${selectedStyle.name} (${visitType} — ${displayPrice})`,
    `• Mapping: ${mapping}`,
    `• Preferred Date: ${date || 'Flexible / Next available'}`,
    `• Time Window: ${timeWindow}`,
    chosenAddOnLabels.length ? `• Add-ons: ${chosenAddOnLabels.join(', ')}` : null,
    notes.trim() ? `• Notes: ${notes.trim()}` : null,
    ``,
    `Thank you! 🤍`,
  ]
    .filter((line) => line !== null)
    .join('\n')

  const handleInstagramBook = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage)
      setCopied(true)
      setTimeout(() => setCopied(false), 3200)
    } catch {
      // Fallback silently if clipboard denied
    }
    window.open(STUDIO.instagramUrl, '_blank', 'noopener,noreferrer')
  }

  const handleCopyOnly = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage)
      setCopied(true)
      setTimeout(() => setCopied(false), 2600)
    } catch {
      // no-op
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[150] flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#1B0506]/68 backdrop-blur-sm"
          />

          {/* Drawer Panel */}
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Book a lash session"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            style={{
              backgroundColor: 'var(--bg)',
              borderColor: 'var(--border)',
              color: 'var(--ink)',
            }}
            className="relative z-10 w-full max-w-[560px] h-full shadow-[-30px_0_90px_-30px_rgba(20,4,5,0.55)] flex flex-col border-l"
          >
            {/* Header */}
            <div
              className="px-6 md:px-9 py-6 border-b flex items-center justify-between backdrop-blur-sm"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--bg-surface)',
              }}
            >
              <div className="flex items-center gap-3.5">
                <SSMonogram
                  className="w-12 h-10"
                  color={isBurgundy ? '#FAF5F0' : '#380E0F'}
                  accent={isBurgundy ? '#DAB991' : '#B58A63'}
                />
                <div>
                  <p
                    className="font-sans text-[9.5px] uppercase tracking-[0.32em]"
                    style={{ color: 'var(--ink-accent)' }}
                  >
                    Private Concierge
                  </p>
                  <h2
                    className="font-display text-2xl md:text-[28px] leading-none font-light"
                    style={{ color: 'var(--ink-heading)' }}
                  >
                    Reserve Your <span className="italic">Session</span>
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close booking drawer"
                style={{
                  borderColor: 'var(--border-strong)',
                  color: 'var(--ink-heading)',
                }}
                className="w-10 h-10 rounded-full border flex items-center justify-center hover:bg-[var(--btn-bg)] hover:text-[var(--btn-fg)] transition-all"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-6 md:px-9 py-7 space-y-7">
              {/* 1. Lash Style Picker */}
              <div>
                <label
                  className="block font-sans text-[10px] uppercase tracking-[0.28em] mb-3"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  01 · Select Lash Style
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  {LASH_STYLES.map((style) => {
                    const active = style.id === selectedId
                    return (
                      <button
                        key={style.id}
                        type="button"
                        onClick={() => setSelectedId(style.id)}
                        style={{
                          backgroundColor: active ? 'var(--btn-bg)' : 'var(--bg-surface)',
                          borderColor: active ? 'var(--btn-bg)' : 'var(--border)',
                          color: active ? 'var(--btn-fg)' : 'var(--ink-heading)',
                        }}
                        className="px-4 py-3 rounded-2xl border text-left transition-all duration-300"
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="font-display text-lg leading-tight">
                            {style.name}
                          </span>
                          <span
                            className="font-editorial text-sm opacity-90"
                            style={{
                              color: active
                                ? isBurgundy
                                  ? '#8A3E42'
                                  : '#DAB991'
                                : 'var(--ink-accent)',
                            }}
                          >
                            {visitType === 'Full Set' ? style.price : style.infillPrice}
                          </span>
                        </div>
                        <span className="block font-sans text-[9.5px] uppercase tracking-[0.18em] mt-1 opacity-70">
                          {style.duration}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* 2. Visit Type */}
              <div>
                <label
                  className="block font-sans text-[10px] uppercase tracking-[0.28em] mb-3"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  02 · Appointment Type
                </label>
                <div
                  className="grid grid-cols-2 gap-2.5 p-1 rounded-full border"
                  style={{
                    borderColor: 'var(--border)',
                    backgroundColor: 'var(--bg-pill)',
                  }}
                >
                  {['Full Set', '2–3 Wk Infill'].map((type) => {
                    const active = visitType === type
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setVisitType(type)}
                        style={{
                          backgroundColor: active ? 'var(--bg)' : 'transparent',
                          color: active ? 'var(--ink-heading)' : 'var(--ink-muted)',
                        }}
                        className={`py-2.5 rounded-full font-sans text-[11px] uppercase tracking-[0.22em] transition-all duration-300 ${
                          active ? 'shadow-sm' : ''
                        }`}
                      >
                        {type}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* 3. Mapping Shape */}
              <div>
                <label
                  className="block font-sans text-[10px] uppercase tracking-[0.28em] mb-3"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  03 · Preferred Eye Mapping
                </label>
                <div className="flex flex-wrap gap-2">
                  {MAPPING_STYLES.map((m) => {
                    const active = mapping === m.label
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setMapping(m.label)}
                        style={{
                          backgroundColor: active ? 'var(--ink-accent)' : 'var(--bg-surface)',
                          borderColor: active ? 'var(--ink-accent)' : 'var(--border)',
                          color: active ? (isBurgundy ? '#380E0F' : '#FAF5F0') : 'var(--ink-secondary)',
                        }}
                        className="px-4 py-2 rounded-full border text-[11px] tracking-[0.14em] transition-all"
                      >
                        {m.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* 4. Date & Time Window */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="booking-date"
                    className="flex items-center gap-1.5 font-sans text-[10px] uppercase tracking-[0.26em] mb-2.5"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    <Calendar className="w-3 h-3" style={{ color: 'var(--ink-gold)' }} strokeWidth={1.5} />
                    Preferred Date
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    style={{
                      borderColor: 'var(--border-strong)',
                      backgroundColor: 'var(--bg-surface)',
                      color: 'var(--ink-heading)',
                    }}
                    className="w-full px-4 py-3 rounded-xl border text-[13.5px] font-light focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-time"
                    className="flex items-center gap-1.5 font-sans text-[10px] uppercase tracking-[0.26em] mb-2.5"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    <Clock className="w-3 h-3" style={{ color: 'var(--ink-gold)' }} strokeWidth={1.5} />
                    Time Window
                  </label>
                  <select
                    id="booking-time"
                    value={timeWindow}
                    onChange={(e) => setTimeWindow(e.target.value)}
                    style={{
                      borderColor: 'var(--border-strong)',
                      backgroundColor: 'var(--bg-surface)',
                      color: 'var(--ink-heading)',
                    }}
                    className="w-full px-4 py-3 rounded-xl border text-[13.5px] font-light focus:outline-none transition-colors"
                  >
                    {TIME_WINDOWS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* 5. Add-Ons */}
              <div>
                <label
                  className="block font-sans text-[10px] uppercase tracking-[0.28em] mb-3"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  04 · Optional Finishing Touches
                </label>
                <div className="flex flex-wrap gap-2">
                  {ADD_ONS.map((addon) => {
                    const selected = addOns.includes(addon.id)
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleAddOn(addon.id)}
                        style={{
                          backgroundColor: selected ? 'var(--btn-bg)' : 'var(--bg-surface)',
                          borderColor: selected ? 'var(--btn-bg)' : 'var(--border)',
                          color: selected ? 'var(--btn-fg)' : 'var(--ink-secondary)',
                        }}
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border text-[11px] transition-all"
                      >
                        {selected && <Check className="w-3 h-3" />}
                        <span>{addon.label}</span>
                        <span className="opacity-80">{addon.price}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* 6. Guest Name & Notes */}
              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block font-sans text-[10px] uppercase tracking-[0.28em] mb-2"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    Your Name
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    placeholder="e.g. Amara"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    style={{
                      borderColor: 'var(--border-strong)',
                      backgroundColor: 'var(--bg-surface)',
                      color: 'var(--ink-heading)',
                    }}
                    className="w-full px-4 py-3 rounded-xl border text-[14px] font-light placeholder:opacity-50 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block font-sans text-[10px] uppercase tracking-[0.28em] mb-2"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    Any Notes or Inspiration (Optional)
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={2}
                    placeholder="Sensitive eyes, special occasion, wispy spikes..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    style={{
                      borderColor: 'var(--border-strong)',
                      backgroundColor: 'var(--bg-surface)',
                      color: 'var(--ink-heading)',
                    }}
                    className="w-full px-4 py-3 rounded-xl border text-[14px] font-light placeholder:opacity-50 focus:outline-none resize-none"
                  />
                </div>
              </div>

              {/* Live Appointment Slip Preview */}
              <div
                className="rounded-2xl border border-dashed p-5"
                style={{
                  borderColor: 'var(--border-strong)',
                  backgroundColor: 'var(--bg-surface)',
                }}
              >
                <div className="flex items-center justify-between mb-3">
                  <span
                    className="font-sans text-[9.5px] uppercase tracking-[0.3em]"
                    style={{ color: 'var(--ink-accent)' }}
                  >
                    Your Booking Slip
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyOnly}
                    style={{ color: 'var(--ink-secondary)' }}
                    className="inline-flex items-center gap-1.5 font-sans text-[10px] uppercase tracking-[0.2em] hover:opacity-75"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3 h-3" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
                <pre
                  className="whitespace-pre-wrap font-sans text-[12px] leading-[1.65] font-light"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {formattedMessage}
                </pre>
              </div>
            </div>

            {/* Sticky Bottom Concierge CTAs */}
            <div
              className="px-6 md:px-9 py-5 border-t space-y-2.5"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--bg)',
              }}
            >
              <a
                href={getWhatsAppUrl(formattedMessage)}
                target="_blank"
                rel="noreferrer"
                style={{
                  backgroundColor: 'var(--btn-bg)',
                  color: 'var(--btn-fg)',
                }}
                className="btn-silk w-full flex items-center justify-center gap-3 py-4 rounded-full font-sans text-[11px] uppercase tracking-[0.26em] hover:opacity-92 transition-all shadow-[0_14px_30px_-14px_rgba(35,10,12,0.5)]"
              >
                <WhatsAppIcon className="w-4 h-4 opacity-85" />
                <span>Send Booking on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={handleInstagramBook}
                style={{
                  borderColor: 'var(--border-strong)',
                  color: 'var(--ink-heading)',
                }}
                className="w-full flex items-center justify-center gap-2.5 py-3.5 rounded-full border font-sans text-[10.5px] uppercase tracking-[0.24em] hover:bg-[var(--bg-surface)] transition-all"
              >
                <InstagramIcon className="w-4 h-4" style={{ color: 'var(--ink-accent)' }} />
                <span>
                  {copied
                    ? 'Slip Copied — Opening Instagram DM...'
                    : `Copy Slip & Message @${STUDIO.instagramHandle}`}
                </span>
              </button>
              <p
                className="text-center font-sans text-[10px] tracking-[0.16em] pt-0.5"
                style={{ color: 'var(--ink-muted)' }}
              >
                Direct reply from {STUDIO.name} to confirm your deposit &amp; directions.
              </p>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
