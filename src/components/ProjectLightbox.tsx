import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Check, Heart, Share2, X } from 'lucide-react'
import type { CatalogPiece, PieceId } from '../types/catalog'
import { whatsappUrl } from '../config/client'

interface Props {
  piece: CatalogPiece | null
  onClose: () => void
  isFavorite: boolean
  onToggleFavorite: (id: PieceId) => void
  onShare: (piece: CatalogPiece) => void
}
export default function ProjectLightbox({ piece, onClose, isFavorite, onToggleFavorite, onShare }: Props) {
  const [view, setView] = useState<'perspective' | 'wood'>('perspective')
  const [zoom, setZoom] = useState(false)
  const [justShared, setJustShared] = useState(false)
  const prefersReducedMotion = Boolean(useReducedMotion())

  useEffect(() => {
    if (!piece) return
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [piece, onClose])
  useEffect(() => { setView('perspective'); setZoom(false); setJustShared(false) }, [piece])

  const handleShare = () => {
    if (!piece) return
    onShare(piece)
    setJustShared(true)
    window.setTimeout(() => setJustShared(false), 2000)
  }

  return <AnimatePresence>
    {piece && <motion.div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`Detalhes de ${piece.title}`}
      onMouseDown={event => { if (event.target === event.currentTarget) onClose() }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: prefersReducedMotion ? 0.01 : 0.3 }}
    >
      <motion.div
        className="inspector-modal"
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 10 }}
        transition={{ duration: prefersReducedMotion ? 0.01 : 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="modal-image">
          <AnimatePresence mode="wait">
            <motion.img
              key={`${piece.id}-${view}`}
              onClick={() => setZoom(!zoom)}
              className={zoom ? 'modal-zoom' : ''}
              src={view === 'perspective' ? piece.image : piece.woodImage}
              alt={view === 'perspective' ? piece.title : `Detalhe da madeira — ${piece.title}`}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: zoom ? 1.5 : 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0.01 : 0.35, ease: [0.22, 1, 0.36, 1] }}
            />
          </AnimatePresence>
          <div className="image-actions">
            <button className={view === 'perspective' ? 'active' : ''} onClick={() => setView('perspective')}>Perspectiva</button>
            <button className={view === 'wood' ? 'active' : ''} onClick={() => setView('wood')}>Detalhe Madeira</button>
          </div>
        </div>
        <div className="modal-content">
          <div className="modal-top"><span className="eyebrow copper">{piece.code}</span><button className="close-button" onClick={onClose} aria-label="Fechar"><X size={18} /></button></div>
          <h3>{piece.title}</h3><p className="modal-subtitle">{piece.subtitle}</p><p className="modal-description">{piece.description}</p>
          <div className="spec-list"><div><span>Matéria-prima</span><strong>{piece.wood}</strong></div><div><span>Acabamento</span><strong>{piece.finish}</strong></div><div><span>Execução</span><strong>Sob Medida (45 a 60 dias)</strong></div></div>
          <div className="modal-secondary-actions">
            <motion.button
              className={`text-action ${isFavorite ? 'is-saved' : ''}`}
              onClick={() => onToggleFavorite(piece.id)}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
            >
              <motion.span
                className="icon-pulse-wrap"
                animate={isFavorite && !prefersReducedMotion ? { scale: [1, 1.25, 1] } : { scale: 1 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <Heart size={16} fill={isFavorite ? 'currentColor' : 'none'} />
              </motion.span>
              {isFavorite ? 'Salvo na minha seleção' : 'Salvar inspiração'}
            </motion.button>
            <motion.button
              className={`text-action ${justShared ? 'is-saved' : ''}`}
              onClick={handleShare}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
            >
              {justShared ? <Check size={16} /> : <Share2 size={16} />}
              {justShared ? 'Link copiado' : 'Compartilhar'}
            </motion.button>
          </div>
          <a className="button-solid modal-cta" href={whatsappUrl(`Olá! Gostaria de consultar um projeto similar à peça ${piece.title} (${piece.code}).`)} target="_blank" rel="noreferrer">Consultar Projeto Similar</a>
        </div>
      </motion.div>
    </motion.div>}
  </AnimatePresence>
}
