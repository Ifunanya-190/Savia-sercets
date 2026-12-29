import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export function SilkCursor() {
  const [visible, setVisible] = useState(false)
  const [label, setLabel] = useState('')
  const [isPointer, setIsPointer] = useState(false)
  const [enabled, setEnabled] = useState(false)

  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  const springX = useSpring(cursorX, { stiffness: 240, damping: 26, mass: 0.5 })
  const springY = useSpring(cursorY, { stiffness: 240, damping: 26, mass: 0.5 })

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches
    if (!finePointer) return

    setEnabled(true)
    document.documentElement.classList.add('custom-cursor-ready')

    const onMove = (e) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
      if (!visible) setVisible(true)

      const target = e.target.closest('[data-cursor], a, button')
      if (target) {
        const customLabel = target.getAttribute('data-cursor') || ''
        setLabel(customLabel)
        setIsPointer(true)
      } else {
        setLabel('')
        setIsPointer(false)
      }
    }

    const onLeave = () => setVisible(false)
    const onEnter = () => setVisible(true)

    window.addEventListener('mousemove', onMove)
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)

    return () => {
      document.documentElement.classList.remove('custom-cursor-ready')
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
    }
  }, [cursorX, cursorY, visible])

  if (!enabled) return null

  return (
    <>
      {/* Inner pinpoint dot */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[999] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FAF5F0] mix-blend-difference"
        style={{
          x: cursorX,
          y: cursorY,
        }}
        animate={{
          width: label ? 0 : isPointer ? 6 : 5,
          height: label ? 0 : isPointer ? 6 : 5,
          opacity: visible ? 1 : 0,
        }}
        transition={{ duration: 0.2 }}
      />

      {/* Outer trailing silk ring / label pill */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[998] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full border border-[#B58A63]/70 backdrop-blur-[2px]"
        style={{
          x: springX,
          y: springY,
        }}
        animate={{
          width: label ? 76 : isPointer ? 44 : 28,
          height: label ? 76 : isPointer ? 44 : 28,
          backgroundColor: label
            ? 'rgba(56, 14, 15, 0.94)'
            : isPointer
              ? 'rgba(218, 185, 145, 0.16)'
              : 'rgba(218, 185, 145, 0)',
          borderColor: label
            ? 'rgba(218, 185, 145, 0.85)'
            : 'rgba(181, 138, 99, 0.72)',
          opacity: visible ? 1 : 0,
        }}
        transition={{ type: 'spring', stiffness: 280, damping: 24 }}
      >
        {label && (
          <span className="font-sans text-[9px] uppercase tracking-[0.26em] text-[#FAF5F0] font-light">
            {label}
          </span>
        )}
      </motion.div>
    </>
  )
}
