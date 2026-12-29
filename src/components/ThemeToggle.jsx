import { useRef } from 'react'
import { motion } from 'framer-motion'

/**
 * Couture Ivory Pearl ↔ Velvet Burgundy Theme Switch
 * Triggers a silky circular radial silk wipe expanding from the button coordinates
 * using the View Transitions API (with graceful CSS cross-fade fallback).
 */
export function ThemeToggle({ theme, onToggle, compact = false }) {
  const isBurgundy = theme === 'burgundy'
  const btnRef = useRef(null)

  const handleClick = (e) => {
    const nextTheme = isBurgundy ? 'light' : 'burgundy'
    const rect = btnRef.current?.getBoundingClientRect()
    const x = rect ? rect.left + rect.width / 2 : e.clientX
    const y = rect ? rect.top + rect.height / 2 : e.clientY

    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    )

    // Silky radial velvet wipe where supported
    if (
      typeof document.startViewTransition === 'function' &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      const transition = document.startViewTransition(() => {
        onToggle(nextTheme)
      })

      transition.ready.then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 680,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)',
          }
        )
      })
    } else {
      onToggle(nextTheme)
    }
  }

  return (
    <button
      ref={btnRef}
      type="button"
      role="switch"
      aria-checked={isBurgundy}
      aria-label={isBurgundy ? 'Switch to Ivory Light Mode' : 'Switch to Burgundy Dark Mode'}
      data-cursor={isBurgundy ? 'IVORY' : 'WINE'}
      onClick={handleClick}
      className={`group relative inline-flex items-center rounded-full border transition-all duration-500 focus:outline-none ${
        compact ? 'w-[62px] h-[30px] p-[3px]' : 'w-[74px] h-[34px] p-[3px]'
      }`}
      style={{
        borderColor: isBurgundy ? 'rgba(218, 185, 145, 0.45)' : 'rgba(56, 14, 15, 0.22)',
        backgroundColor: isBurgundy ? '#260809' : '#F3E8DF',
        boxShadow: isBurgundy
          ? 'inset 0 2px 6px rgba(0,0,0,0.45)'
          : 'inset 0 2px 6px rgba(56,14,15,0.08)',
      }}
    >
      {/* Subtle tiny dual indicators inside track */}
      <span
        className={`absolute left-2.5 text-[8px] font-sans tracking-[0.18em] uppercase transition-opacity duration-300 ${
          isBurgundy ? 'opacity-65 text-[#DAB991]' : 'opacity-0'
        }`}
      >
        {!compact && 'IV'}
      </span>
      <span
        className={`absolute right-2.5 text-[8px] font-sans tracking-[0.18em] uppercase transition-opacity duration-300 ${
          !isBurgundy ? 'opacity-60 text-[#380E0F]' : 'opacity-0'
        }`}
      >
        {!compact && 'SS'}
      </span>

      {/* Gliding Pearl ↔ Velvet Burgundy Gem Orb */}
      <motion.span
        layout
        transition={{ type: 'spring', stiffness: 420, damping: 28 }}
        className={`relative z-10 rounded-full flex items-center justify-center ${
          compact ? 'w-6 h-6' : 'w-7 h-7'
        } ${isBurgundy ? 'ml-auto' : 'mr-auto'}`}
        style={{
          background: isBurgundy
            ? 'radial-gradient(circle at 30% 30%, #FAF5F0 0%, #EAD5C8 65%, #DAB991 100%)'
            : 'radial-gradient(circle at 30% 28%, #6D2225 0%, #380E0F 72%, #240708 100%)',
          boxShadow: isBurgundy
            ? '0 2px 10px rgba(218, 185, 145, 0.45)'
            : '0 2px 10px rgba(56, 14, 15, 0.35)',
        }}
      >
        {/* Engraved tiny crescent/star sparkle inside the gem */}
        <svg
          viewBox="0 0 16 16"
          className={compact ? 'w-3 h-3' : 'w-3.5 h-3.5'}
          fill="none"
          aria-hidden="true"
        >
          {isBurgundy ? (
            /* Delicate Sun/Diamond in Ivory Pearl when in Burgundy Mode (tap for Ivory) */
            <path
              d="M8 2L9.1 6.9L14 8L9.1 9.1L8 14L6.9 9.1L2 8L6.9 6.9L8 2Z"
              fill="#380E0F"
            />
          ) : (
            /* Delicate Crescent in Burgundy Gem when in Ivory Mode (tap for Burgundy) */
            <path
              d="M10.8 10.6A4.5 4.5 0 0 1 5.4 5.2a4.6 4.6 0 1 0 5.4 5.4Z"
              fill="#FAF5F0"
            />
          )}
        </svg>
      </motion.span>
    </button>
  )
}
