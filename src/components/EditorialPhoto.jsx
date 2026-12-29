import { useState } from 'react'
import { SSMonogram } from './SaviaLogo'

export function EditorialPhoto({
  src,
  alt,
  label,
  sublabel,
  className = '',
  imgClassName = '',
  tone = '#EAE0D8',
  dark = false,
  onLoad,
  ...imgProps
}) {
  const [loaded, setLoaded] = useState(false)
  const [errored, setErrored] = useState(false)

  const bgGradient = dark
    ? `linear-gradient(155deg, ${tone} 0%, #3E1113 55%, #2A090A 100%)`
    : `linear-gradient(155deg, ${tone} 0%, #DFC8BD 52%, #C9B1A5 100%)`

  return (
    <div
      className={`relative w-full h-full overflow-hidden transition-colors duration-500 ${className}`}
      style={{ background: bgGradient }}
    >
      {/* Subtle silk ambient sheen behind loading/fallback state */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-12 -right-12 w-48 h-48 rounded-full blur-3xl ${
          dark ? 'bg-[#DAB991]/12' : 'bg-[#FAF5F0]/45'
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-10 -left-10 w-44 h-44 rounded-full blur-3xl ${
          dark ? 'bg-[#8E292D]/30' : 'bg-[#9E6568]/20'
        }`}
      />

      {!errored ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onLoad={(e) => {
            setLoaded(true)
            onLoad?.(e)
          }}
          onError={() => setErrored(true)}
          className={`w-full h-full object-cover object-center transition-opacity duration-700 ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
          {...imgProps}
        />
      ) : null}

      {/* Couture SS satin-card fallback shown only while loading or if image cannot be reached */}
      {(!loaded || errored) && (
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center text-center p-6 pointer-events-none ${
            errored ? 'opacity-100' : 'opacity-85'
          }`}
        >
          <div className="w-24 h-20 md:w-28 md:h-24 mb-3 opacity-85">
            <SSMonogram
              className="w-full h-full"
              color={dark ? '#FAF5F0' : '#380E0F'}
              accent={dark ? '#DAB991' : '#B58A63'}
            />
          </div>
          {label && (
            <p
              className={`font-display italic text-xl md:text-2xl leading-tight ${
                dark ? 'text-[#FAF5F0]' : 'text-[#380E0F]'
              }`}
            >
              {label}
            </p>
          )}
          {sublabel && (
            <p
              className={`mt-1 font-sans text-[9.5px] uppercase tracking-[0.28em] ${
                dark ? 'text-[#D8BCB2]' : 'text-[#6E4F4B]'
              }`}
            >
              {sublabel}
            </p>
          )}
        </div>
      )}
    </div>
  )
}
