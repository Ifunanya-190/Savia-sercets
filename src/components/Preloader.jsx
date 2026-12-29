import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SSMonogram, SaviaWordmark } from './SaviaLogo'

export function Preloader({ onComplete }) {
  const [stage, setStage] = useState('drawing') // 'drawing' -> 'curtain' -> 'done'

  useEffect(() => {
    const t1 = setTimeout(() => setStage('curtain'), 1850)
    const t2 = setTimeout(() => {
      setStage('done')
      onComplete?.()
    }, 2650)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [onComplete])

  return (
    <AnimatePresence>
      {stage !== 'done' && (
        <div className="fixed inset-0 z-[1000] pointer-events-none flex">
          {/* Left velvet burgundy curtain panel */}
          <motion.div
            className="w-1/2 h-full bg-[#380E0F] border-r border-[#DAB991]/15"
            initial={{ x: 0 }}
            animate={{ x: stage === 'curtain' ? '-100%' : 0 }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          />
          {/* Right velvet burgundy curtain panel */}
          <motion.div
            className="w-1/2 h-full bg-[#380E0F] border-l border-[#DAB991]/15"
            initial={{ x: 0 }}
            animate={{ x: stage === 'curtain' ? '100%' : 0 }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          />

          {/* Centered illuminated SS monogram + Exact Savia Secrets Logo */}
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center px-6"
            animate={{
              opacity: stage === 'curtain' ? 0 : 1,
              scale: stage === 'curtain' ? 1.06 : 1,
            }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative">
              <div className="absolute inset-0 blur-3xl bg-[#E8B8B2]/18 rounded-full scale-150" />
              <SSMonogram
                className="relative w-28 h-24 md:w-36 md:h-28"
                color="#FAF5F0"
                accent="#DAB991"
                animated
              />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5"
            >
              <SaviaWordmark
                variant="wordmark"
                lightInk
                className="h-10 md:h-12 w-auto"
              />
            </motion.div>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.9, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 w-20 h-[1px] bg-gradient-to-r from-transparent via-[#DAB991] to-transparent"
            />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
