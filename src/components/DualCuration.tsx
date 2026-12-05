import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Check, Heart, Share2 } from 'lucide-react'
import { CATALOG } from '../config/catalog'
import type { CatalogPiece, PieceId } from '../types/catalog'

interface Props {
  eyebrow: string; title: string; description: string
  items: readonly { id: string; code: string; title: string; material: string; image: string }[]
  inverted?: boolean
  onSelect: (id: string) => void
  favoriteIds: PieceId[]
  onToggleFavorite: (id: PieceId) => void
  onShare: (piece: CatalogPiece) => void
}

interface CardProps {
  item: { id: string; code: string; title: string; material: string; image: string }
  index: number
  saved: boolean
  desktopParallax: boolean
  prefersReducedMotion: boolean
  onSelect: (id: string) => void
  onToggleFavorite: (id: PieceId) => void
  onShare: (piece: CatalogPiece) => void
}

function ProjectCard({
  item,
  index,
  saved,
  desktopParallax,
  prefersReducedMotion,
  onSelect,
  onToggleFavorite,
  onShare,
}: CardProps) {
  const cardRef = useRef<HTMLElement>(null)
  const [justShared, setJustShared] = useState(false)
  const piece = CATALOG[item.id]

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  })
  const parallaxY = useTransform(scrollYProgress, [0, 1], [-18, 18])

  const handleShare = () => {
    if (!piece) return
    onShare(piece)
    setJustShared(true)
    window.setTimeout(() => setJustShared(false), 1800)
  }

  return (
    <motion.article
      ref={cardRef}
      className={`project-card card-${index + 1}`}
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: index * 0.08 }}
    >
      <div className="project-image-wrap" data-cursor="explore">
        <button className="project-image-trigger" onClick={() => onSelect(item.id)} aria-label={`Inspecionar ${item.title}`}>
          <motion.div
            className="project-image-parallax"
            style={desktopParallax && !prefersReducedMotion ? { y: parallaxY } : undefined}
          >
            <motion.img
              className="gallery-img"
              src={item.image}
              alt={item.title}
              loading="lazy"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 1.07, filter: 'blur(8px)' }}
              whileInView={{ opacity: 1, scale: desktopParallax ? 1.06 : 1, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
            />
          </motion.div>
        </button>
        <div className="project-quick-actions">
          <motion.button
            className={`quick-action ${saved ? 'is-saved' : ''}`}
            onClick={() => onToggleFavorite(item.id as PieceId)}
            aria-label={saved ? `Remover ${item.title} dos favoritos` : `Salvar ${item.title} nos favoritos`}
            title={saved ? 'Remover dos favoritos' : 'Salvar inspiração'}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.88 }}
          >
            <motion.span
              className="icon-pulse-wrap"
              animate={saved && !prefersReducedMotion ? { scale: [1, 1.25, 1] } : { scale: 1 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <Heart size={17} fill={saved ? 'currentColor' : 'none'} />
            </motion.span>
          </motion.button>
          <motion.button
            className={`quick-action ${justShared ? 'is-shared' : ''}`}
            onClick={handleShare}
            aria-label={`Compartilhar ${item.title}`}
            title={justShared ? 'Link copiado' : 'Compartilhar projeto'}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.88 }}
          >
            {justShared ? <Check size={16} /> : <Share2 size={16} />}
          </motion.button>
        </div>
      </div>
      <motion.button
        className="project-meta project-meta-button"
        onClick={() => onSelect(item.id)}
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      >
        <div><h3>{item.title}</h3><p>{item.material}</p></div>
        <span>+ Inspecionar</span>
      </motion.button>
    </motion.article>
  )
}

export default function DualCuration({ eyebrow, title, description, items, inverted = false, onSelect, favoriteIds, onToggleFavorite, onShare }: Props) {
  const prefersReducedMotion = Boolean(useReducedMotion())
  const [desktopParallax, setDesktopParallax] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine) and (min-width: 801px)')
    const update = () => setDesktopParallax(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  return (
    <section id={inverted ? undefined : 'curadoria'} className="curation content-width section-space">
      <motion.div
        className="section-heading"
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div>
        <p>{description}</p>
      </motion.div>
      <div className={`curation-grid ${inverted ? 'inverted' : ''}`}>
        {items.map((item, index) => (
          <ProjectCard
            key={item.id}
            item={item}
            index={index}
            saved={favoriteIds.includes(item.id as PieceId)}
            desktopParallax={desktopParallax}
            prefersReducedMotion={prefersReducedMotion}
            onSelect={onSelect}
            onToggleFavorite={onToggleFavorite}
            onShare={onShare}
          />
        ))}
      </div>
    </section>
  )
}
