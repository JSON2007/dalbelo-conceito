import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Heart, Share2, Trash2, X } from 'lucide-react'
import type { CatalogPiece, PieceId } from '../types/catalog'

interface Props {
  open: boolean; onClose: () => void; pieces: CatalogPiece[]
  onSelect: (id: PieceId) => void; onRemove: (id: PieceId) => void
  onShareCollection: () => void; onSharePiece: (piece: CatalogPiece) => void
  onBriefing: () => void
}
export default function FavoritesDrawer({ open, onClose, pieces, onSelect, onRemove, onShareCollection, onSharePiece, onBriefing }: Props) {
  useEffect(() => {
    if (!open) return
    const key = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    document.addEventListener('keydown', key)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', key); document.body.style.overflow = '' }
  }, [open, onClose])
  return <AnimatePresence>
    {open && <motion.div className="favorites-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) onClose() }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.aside className="favorites-drawer" role="dialog" aria-modal="true" aria-label="Minha seleção de projetos" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ duration: .35, ease: [0.22, 1, 0.36, 1] }}>
        <div className="favorites-header"><div><span className="eyebrow copper">ATELIÊ VÉRTICE</span><h2>Minha seleção</h2><p>{pieces.length ? `${pieces.length} ${pieces.length === 1 ? 'inspiração salva' : 'inspirações salvas'}` : 'Suas referências favoritas em um só lugar'}</p></div><button className="close-button" onClick={onClose} aria-label="Fechar"><X size={20}/></button></div>
        {pieces.length === 0 ? <div className="favorites-empty"><Heart size={28}/><p>Você ainda não salvou nenhuma inspiração.</p><span>Explore os projetos e toque no coração para montar sua seleção.</span><button className="button-solid" onClick={onClose}>Explorar projetos</button></div> : <>
          <div className="favorites-list">
            {pieces.map(piece => <article className="favorite-item" key={piece.id}>
              <button className="favorite-image" onClick={() => onSelect(piece.id)} aria-label={`Abrir ${piece.title}`}><img src={piece.image} alt={piece.title}/></button>
              <div className="favorite-info"><button className="favorite-title" onClick={() => onSelect(piece.id)}>{piece.title}<ArrowUpRight size={14}/></button><span>{piece.subtitle}</span><div className="favorite-item-actions"><button onClick={() => onSharePiece(piece)}><Share2 size={14}/> Compartilhar</button><button onClick={() => onRemove(piece.id)}><Trash2 size={14}/> Remover</button></div></div>
            </article>)}
          </div>
          <div className="favorites-footer"><button className="text-action" onClick={onShareCollection}><Share2 size={16}/> Compartilhar seleção no WhatsApp</button><button className="button-solid" onClick={onBriefing}>Criar projeto inspirado nestas referências</button></div>
        </>}
      </motion.aside>
    </motion.div>}
  </AnimatePresence>
}
