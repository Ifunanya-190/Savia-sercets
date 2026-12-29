import { SparkleIcon } from './Icons'

const ITEMS = [
  'Classic 1:1 Silk',
  'Airy Hybrid',
  'Wispy Cat-Eye',
  'Russian Volume',
  'Mega Couture',
  'Custom Eye Mapping',
  'Botanical Lash Bath',
  'Savia Secrets Salon',
]

export function MarqueeRibbon() {
  const repeated = [...ITEMS, ...ITEMS]

  return (
    <div
      className="relative py-5 border-y overflow-hidden select-none transition-colors duration-500"
      style={{
        borderColor: 'var(--border)',
        backgroundColor: 'var(--bg-surface-alt)',
      }}
    >
      <div className="animate-marquee flex items-center gap-10">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-10 shrink-0">
            <span
              className="font-display italic text-[22px] md:text-[26px] tracking-[0.02em] font-light"
              style={{ color: 'var(--ink-heading)' }}
            >
              {item}
            </span>
            <SparkleIcon
              className="w-3 h-3 opacity-80"
              style={{ color: 'var(--ink-gold)' }}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
