import { CLIENT_CONFIG } from '../config/client'
interface Props { onBriefing: () => void }
export default function Footer({ onBriefing }: Props) {
  return (
    <footer className="footer !pt-0 !pb-0">
      <div className="content-width">
        <div className="footer-cta py-24 md:py-32 !pb-24 md:!pb-32">
          <span className="eyebrow">{CLIENT_CONFIG.footer.eyebrow}</span>
          <h2>{CLIENT_CONFIG.footer.title}</h2>
          <button className="button-solid" onClick={onBriefing}>{CLIENT_CONFIG.footer.cta}</button>
        </div>
      </div>
      <div className="bg-[#E6DFD5] text-[#231D18] border-t border-[#231D18]/12">
        <div className="content-width py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-[11px] uppercase tracking-[0.14em]">
          <div className="flex flex-col gap-1">
            <span className="font-medium tracking-[0.2em]">{CLIENT_CONFIG.brand.name}</span>
            <span className="opacity-75 normal-case tracking-normal">{CLIENT_CONFIG.brand.address} • {CLIENT_CONFIG.brand.email}</span>
          </div>
          <nav className="flex items-center gap-6">
            <a href="#curadoria" className="hover:opacity-70 transition-opacity">PROJETOS</a>
            <a href="#assinatura" className="hover:opacity-70 transition-opacity">O ATELIÊ</a>
            <a href="#processo" className="hover:opacity-70 transition-opacity">PROCESSO</a>
          </nav>
          <div className="flex flex-col md:items-end gap-1 opacity-75 normal-case tracking-normal">
            <div className="flex items-center gap-4">
              <a href={CLIENT_CONFIG.brand.instagram} target="_blank" rel="noreferrer" className="hover:opacity-100 underline-offset-4 hover:underline">Instagram</a>
              <span>© {new Date().getFullYear()} Ateliê Vértice</span>
            </div>
            <span>Arquitetura digital por Yan Dal Belo</span>
          </div>
        </div>
      </div>
    </footer>
  )
}