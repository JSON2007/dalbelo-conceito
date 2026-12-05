import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

export default function ContextualCursor() {
  const prefersReducedMotion = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)

  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  const springConfig = { damping: 28, stiffness: 320, mass: 0.45 }
  const x = useSpring(cursorX, springConfig)
  const y = useSpring(cursorY, springConfig)

  useEffect(() => {
    const media = window.matchMedia('(hover: hover) and (pointer: fine)')
    const update = () => setEnabled(media.matches && !prefersReducedMotion)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [prefersReducedMotion])

  useEffect(() => {
    if (!enabled) return

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX + 16)
      cursorY.set(e.clientY + 16)

      const target = e.target as HTMLElement | null
      const interactivePhoto = target?.closest('[data-cursor="explore"]')
      const overAction = target?.closest('.project-quick-actions, .hotspot-pin, .overview-button')
      setVisible(Boolean(interactivePhoto) && !overAction)
    }

    const handleMouseLeave = () => setVisible(false)

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    document.addEventListener('mouseleave', handleMouseLeave)
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [enabled, cursorX, cursorY])

  if (!enabled) return null

  return (
    <motion.div
      className="contextual-cursor"
      aria-hidden="true"
      style={{ x, y }}
      initial={false}
      animate={{
        opacity: visible ? 1 : 0,
        scale: visible ? 1 : 0.92,
      }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
    >
      EXPLORAR +
    </motion.div>
  )
}
