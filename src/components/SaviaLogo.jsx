import { motion } from 'framer-motion'

/**
 * Exact extracted Savia Secrets wordmark / full logo artwork.
 * Uses the EXACT font styling, swashes, and proportions from the client's official logo image:
 *  - light mode  -> deep logo burgundy (#380E0F) ink
 *  - dark mode   -> luminous silk ivory (#FAF5F0) ink
 */
export function SaviaWordmark({
  variant = 'wordmark', // 'wordmark' | 'full'
  lightInk = false,
  className = 'h-10 w-auto',
  alt = 'Savia Secrets — Luxury Beauty Salon',
}) {
  const src =
    variant === 'full'
      ? lightInk
        ? '/images/savia-full-logo.png'
        : '/images/savia-full-logo-burgundy.png'
      : lightInk
        ? '/images/savia-wordmark.png'
        : '/images/savia-wordmark-burgundy.png'

  return (
    <img
      src={src}
      alt={alt}
      draggable="false"
      className={`select-none object-contain transition-opacity duration-500 ${className}`}
    />
  )
}

/**
 * Bespoke SS (Savia Secrets) Interlocking Monogram
 * Faithfully echoes the exact typographic anatomy of the official SAVIA SECRETS logo:
 *  - Sculptural left 'S' (SAVIA): sweeping hairline upper arch, thick bold diagonal waist,
 *    open delicate lower bowl, and crisp lower-left flared serif terminal.
 *  - Continuous diagonal calligraphic ribbon swash soaring upward from bottom-left across the waist.
 *  - Ethereal hairline right 'S' (SECRETS): slender single-weight serif curve nested snugly lower-right.
 */
export function SSMonogram({
  className = 'w-11 h-11',
  color = 'currentColor',
  accent = '#D4B28C',
  animated = false,
}) {
  const ease = [0.22, 1, 0.36, 1]

  return (
    <svg
      viewBox="0 0 132 108"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Savia Secrets SS Monogram"
    >
      {/* ── LEFT 'S' (from SAVIA): Dramatic thick-thin Didone anatomy ── */}
      {/* Fine upper arch curve sweeping over top */}
      <motion.path
        d="M 55.5 29 C 53.5 16.5, 31 12.5, 22.8 23 C 17 30.5, 20.5 39.2, 31 44.5"
        stroke={color}
        strokeWidth="1.55"
        strokeLinecap="round"
        initial={animated ? { pathLength: 0, opacity: 0 } : false}
        animate={animated ? { pathLength: 1, opacity: 1 } : undefined}
        transition={{ duration: 0.95, ease, delay: 0.1 }}
      />
      {/* Delicate upper-right spur drop */}
      <motion.path
        d="M 54.4 25 L 55.8 31.8"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        initial={animated ? { pathLength: 0, opacity: 0 } : false}
        animate={animated ? { pathLength: 1, opacity: 1 } : undefined}
        transition={{ duration: 0.45, ease, delay: 0.55 }}
      />

      {/* Sculptural BOLD diagonal waist spine (the unmistakable signature of SAVIA's 'S') */}
      <motion.path
        d="M 23.2 27.5 C 21.5 39.5, 33.5 43.2, 43.5 48.2 C 55.2 54.2, 60.2 63.5, 54.8 73.5"
        stroke={color}
        strokeWidth="5.4"
        strokeLinecap="butt"
        initial={animated ? { pathLength: 0, opacity: 0 } : false}
        animate={animated ? { pathLength: 1, opacity: 1 } : undefined}
        transition={{ duration: 0.9, ease, delay: 0.2 }}
      />

      {/* Fine lower bowl returning left into delicate serif spur */}
      <motion.path
        d="M 55 71 C 50.5 84.5, 27.5 86.2, 18.8 73.8"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        initial={animated ? { pathLength: 0, opacity: 0 } : false}
        animate={animated ? { pathLength: 1, opacity: 1 } : undefined}
        transition={{ duration: 0.85, ease, delay: 0.35 }}
      />
      {/* Bottom-left curved wedge finial */}
      <motion.path
        d="M 18.6 70.5 L 18.2 76.2"
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
        initial={animated ? { pathLength: 0, opacity: 0 } : false}
        animate={animated ? { pathLength: 1, opacity: 1 } : undefined}
        transition={{ duration: 0.4, ease, delay: 0.7 }}
      />

      {/* ── Signature Continuous Calligraphic Ribbon Swash linking S → S ── */}
      <motion.path
        d="M 9.5 86.5 C 21.5 64, 38.5 51, 56 54.5 C 68.5 57, 74.5 65.5, 84.5 61.5"
        stroke={accent}
        strokeWidth="1.65"
        strokeLinecap="round"
        initial={animated ? { pathLength: 0, opacity: 0 } : false}
        animate={animated ? { pathLength: 1, opacity: 1 } : undefined}
        transition={{ duration: 1.25, ease, delay: 0.42 }}
      />

      {/* ── RIGHT 'S' (from SECRETS): Ethereal ultra-thin hairline serif ── */}
      <motion.path
        d="M 111.5 47.2 C 107.2 38.8, 90.8 38.2, 85.4 46.8 C 80.2 55.2, 91.5 61.5, 100.8 66.2 C 110.2 71, 114.2 80.2, 106.2 87.2 C 98.2 94.2, 81.5 91.8, 76.8 82.8"
        stroke={color}
        strokeWidth="1.65"
        strokeLinecap="round"
        initial={animated ? { pathLength: 0, opacity: 0 } : false}
        animate={animated ? { pathLength: 1, opacity: 1 } : undefined}
        transition={{ duration: 1.15, ease, delay: 0.5 }}
      />
      {/* Subtle contrast thickening on right S diagonal for jewel-like luxury */}
      <motion.path
        d="M 85.6 50.8 C 87.2 59.5, 102.2 63.5, 108.4 72.2"
        stroke={color}
        strokeWidth="2.9"
        strokeLinecap="round"
        initial={animated ? { pathLength: 0, opacity: 0 } : false}
        animate={animated ? { pathLength: 1, opacity: 1 } : undefined}
        transition={{ duration: 0.75, ease, delay: 0.75 }}
      />

      {/* Tiny upper-right graceful flourish echo from the final A swash */}
      <motion.path
        d="M 103 33.5 C 110 38.5, 117.5 36.2, 122.5 29"
        stroke={accent}
        strokeWidth="1.15"
        strokeLinecap="round"
        initial={animated ? { pathLength: 0, opacity: 0 } : false}
        animate={animated ? { pathLength: 1, opacity: 1 } : undefined}
        transition={{ duration: 0.7, ease, delay: 0.9 }}
      />

      {/* Delicate 4-point sparkle accent dot */}
      <motion.path
        d="M 65.5 20 L 66.6 23.4 L 70 24.5 L 66.6 25.6 L 65.5 29 L 64.4 25.6 L 61 24.5 L 64.4 23.4 Z"
        fill={accent}
        initial={animated ? { scale: 0, opacity: 0 } : false}
        animate={animated ? { scale: 1, opacity: 1 } : undefined}
        transition={{ duration: 0.55, ease, delay: 1.0 }}
      />
    </svg>
  )
}

/**
 * Rotating Circular Wax-Seal / Atelier Stamp Crest orbiting the bespoke SS monogram
 */
export function SSRotatingSeal({
  size = 132,
  dark = false,
  className = '',
  id = 'ss-seal-path',
}) {
  const ringColor = dark ? '#DAB991' : '#8A3E42'
  const textColor = dark ? '#EBD8CD' : '#522224'
  const stroke = dark ? '#FAF5F0' : '#380E0F'

  return (
    <div
      className={`relative inline-flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 180 180"
        className="w-full h-full animate-slow-spin"
        aria-hidden="true"
      >
        <defs>
          <path
            id={id}
            d="M 90, 90 m -68, 0 a 68,68 0 1,1 136,0 a 68,68 0 1,1 -136,0"
          />
        </defs>
        <circle
          cx="90"
          cy="90"
          r="84"
          fill="none"
          stroke={ringColor}
          strokeWidth="0.6"
          strokeOpacity="0.45"
        />
        <text
          fill={textColor}
          fontSize="9.5"
          fontFamily="Jost, sans-serif"
          letterSpacing="3.2"
          fontWeight="300"
        >
          <textPath href={`#${id}`} startOffset="0%">
            • SAVIA SECRETS • LUXURY BEAUTY SALON • SS
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <SSMonogram
          className="w-[52%] h-[52%]"
          color={stroke}
          accent={ringColor}
        />
      </div>
    </div>
  )
}
