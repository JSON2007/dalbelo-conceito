import { useEffect, useState } from 'react'
import { Heart, Menu } from 'lucide-react'
import { CLIENT_CONFIG } from '../config/client'

interface Props { onBriefing: () => void; favoriteCount: number; onFavorites: () => void }
export default function Navbar({ onBriefing, favoriteCount, onFavorites }: Props) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > window.innerHeight * 0.75)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  return <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
    <div className="nav-inner">
      <a href="#" className="wordmark">{CLIENT_CONFIG.brand.name}</a>
      <nav className="nav-links">
        <a href="#curadoria">Projetos</a><a href="#assinatura">O Ateliê</a><a href="#processo">Processo</a>
      </nav>
      <div className="nav-actions">
        <button className="favorites-nav" onClick={onFavorites} aria-label={`Minha seleção, ${favoriteCount} projetos salvos`}>
          <Menu size={18} className="md:hidden" />
          <Heart size={16} className="hidden md:inline-block" /> <span>Minha seleção</span>{favoriteCount > 0 && <span className="favorites-count">{favoriteCount}</span>}
        </button>
        <button className="button-outline hidden md:inline-flex" onClick={onBriefing}>Solicitar Projeto</button>
      </div>
    </div>
  </header>
}
