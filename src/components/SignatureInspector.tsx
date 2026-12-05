import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import { CLIENT_CONFIG } from '../config/client'

export default function SignatureInspector() {
  const [active, setActive] = useState(0)
  const prefersReducedMotion = Boolean(useReducedMotion())

  const samples = [
    {
      tag: 'VISÃO GERAL • PEÇA ASSINATURA',
      title: CLIENT_CONFIG.signature.title,
      desc: 'Ilha gourmet esculpida em lâmina natural de nogueira com painel ripado contínuo e iluminação arquitetônica integrada.',
      img: '/images/cozinha-integrada-ilha-nogueira.webp',
      label: 'Visão Geral',
    },
    ...CLIENT_CONFIG.signature.hotspots.map((point, index) => ({
      tag: point.tag,
      title: point.title,
      desc: point.desc,
      img: point.img,
      label: `0${index + 1}`,
    })),
  ]

  const current = samples[active]

  return (
    <section id="assinatura" className="signature section-space scroll-mt-24">
      <div className="signature-inner">
        <div className="signature-heading">
          <div>
            <span className="eyebrow copper">{CLIENT_CONFIG.signature.eyebrow}</span>
            <h2>{CLIENT_CONFIG.signature.title}</h2>
          </div>
          <p>Selecione uma amostra abaixo para inspecionar os encaixes</p>
        </div>

        <div className="relative w-full aspect-[4/3] md:aspect-[16/10] overflow-hidden bg-[#E6DFD5]">
          <AnimatePresence mode="wait">
            <motion.img
              key={current.img}
              src={current.img}
              alt={current.title}
              className="w-full h-full object-cover"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0.01 : 0.25, ease: [0.22, 1, 0.36, 1] }}
              loading="lazy"
            />
          </AnimatePresence>
        </div>

        <div className="grid grid-cols-4 gap-3 mt-4 max-w-md">
          {samples.map((sample, index) => (
            <button
              key={sample.label}
              type="button"
              onClick={() => setActive(index)}
              aria-label={sample.title}
              aria-pressed={active === index}
              className={`relative aspect-square overflow-hidden border transition-colors ${
                active === index ? 'border-[#8B5A36]' : 'border-[#231D18]/15 opacity-75 hover:opacity-100'
              }`}
            >
              <img src={sample.img} alt={sample.label} className="w-full h-full object-cover" loading="lazy" />
            </button>
          ))}
        </div>

        <div className="mt-6">
          <span className="eyebrow copper">{current.tag}</span>
          <h3 className="mt-1">{current.title}</h3>
          <p className="mt-2">{current.desc}</p>
        </div>
      </div>
    </section>
  )
}
