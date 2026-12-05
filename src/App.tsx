import { useEffect, useMemo, useState } from 'react'
import Navbar from './components/Navbar'
import HeroScrubCanvas from './components/HeroScrubCanvas'
import DualCuration from './components/DualCuration'
import SignatureInspector from './components/SignatureInspector'
import AtelierCraft from './components/AtelierCraft'
import Footer from './components/Footer'
import ProjectLightbox from './components/ProjectLightbox'
import BriefingModal from './components/BriefingModal'
import FavoritesDrawer from './components/FavoritesDrawer'
import ContextualCursor from './components/ContextualCursor'
import { CLIENT_CONFIG, whatsappUrl } from './config/client'
import { CATALOG } from './config/catalog'
import type { CatalogPiece, PieceId } from './types/catalog'

const STORAGE_KEY = 'vertice-favorites'

function readFavorites(): PieceId[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    if (!Array.isArray(value)) return []
    return value.filter((id): id is PieceId => typeof id === 'string' && id in CATALOG)
  } catch { return [] }
}

export default function App() {
  const [selectedPiece, setSelectedPiece] = useState<CatalogPiece | null>(null)
  const [briefingOpen, setBriefingOpen] = useState(false)
  const [favoritesOpen, setFavoritesOpen] = useState(false)
  const [favoriteIds, setFavoriteIds] = useState<PieceId[]>(readFavorites)
  const [notice, setNotice] = useState(false)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favoriteIds))
  }, [favoriteIds])

  useEffect(() => {
    const openFromHash = () => {
      const match = window.location.hash.match(/^#projeto-(.+)$/)
      if (match && match[1] in CATALOG) setSelectedPiece(CATALOG[match[1]])
    }
    openFromHash()
    window.addEventListener('hashchange', openFromHash)
    return () => window.removeEventListener('hashchange', openFromHash)
  }, [])

  const favorites = useMemo(
    () => favoriteIds.map(id => CATALOG[id]).filter(Boolean),
    [favoriteIds]
  )
  const selectPiece = (id: string) => setSelectedPiece(CATALOG[id] ?? null)
  const toggleFavorite = (id: PieceId) => {
    setFavoriteIds(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id])
  }
  const sharePiece = async (piece: CatalogPiece) => {
    const url = `${window.location.origin}${window.location.pathname}#projeto-${piece.id}`
    const shareData = { title: `${piece.title} | Ateliê Vértice`, text: `Inspiração do Ateliê Vértice: ${piece.title}`, url }
    try {
      if (navigator.share) await navigator.share(shareData)
      else {
        await navigator.clipboard.writeText(url)
        setNotice(true)
        window.setTimeout(() => setNotice(false), 3000)
      }
    } catch (error) {
      if (error instanceof Error && error.name !== 'AbortError') {
        try { await navigator.clipboard.writeText(url); setNotice(true); window.setTimeout(() => setNotice(false), 3000) } catch { /* clipboard indisponível */ }
      }
    }
  }
  const shareCollection = () => {
    if (!favorites.length) return
    const lines = favorites.map(piece => `• ${piece.title}: ${window.location.origin}${window.location.pathname}#projeto-${piece.id}`)
    const message = `Olá! Separei estas inspirações de ${CLIENT_CONFIG.brand.name}:\n\n${lines.join('\n')}\n\nGostaria de conversar sobre um projeto inspirado nessas referências.`
    window.open(whatsappUrl(message), '_blank', 'noopener,noreferrer')
  }
  const openBriefing = () => setBriefingOpen(true)

  return <>
    <div className="paper-grain" aria-hidden="true" />
    <ContextualCursor />
    <Navbar onBriefing={openBriefing} favoriteCount={favorites.length} onFavorites={() => setFavoritesOpen(true)} />
    <main>
      <HeroScrubCanvas />
      <DualCuration {...CLIENT_CONFIG.curationA} onSelect={selectPiece} favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite} onShare={sharePiece} />
      <SignatureInspector />
      <DualCuration {...CLIENT_CONFIG.curationB} inverted onSelect={selectPiece} favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite} onShare={sharePiece} />
      <div className="content-width catalog-link"><button onClick={() => { setNotice(true); window.setTimeout(() => setNotice(false), 4200) }}>Explorar acervo completo <span>→</span></button>{notice && <div className="toast-notice">Link copiado ou ação concluída.</div>}</div>
      <AtelierCraft />
    </main>
    <Footer onBriefing={openBriefing} />
    <ProjectLightbox piece={selectedPiece} onClose={() => setSelectedPiece(null)} isFavorite={selectedPiece ? favoriteIds.includes(selectedPiece.id) : false} onToggleFavorite={toggleFavorite} onShare={sharePiece} />
    <FavoritesDrawer open={favoritesOpen} onClose={() => setFavoritesOpen(false)} pieces={favorites} onSelect={(id) => { setFavoritesOpen(false); selectPiece(id) }} onRemove={toggleFavorite} onShareCollection={shareCollection} onSharePiece={sharePiece} onBriefing={() => { setFavoritesOpen(false); openBriefing() }} />
    <BriefingModal open={briefingOpen} onClose={() => setBriefingOpen(false)} />
  </>
}
