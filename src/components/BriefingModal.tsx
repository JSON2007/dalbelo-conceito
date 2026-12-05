import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { CLIENT_CONFIG, whatsappUrl } from '../config/client'
interface Props { open: boolean; onClose: () => void }
export default function BriefingModal({ open, onClose }: Props) {
  const [name, setName] = useState(''), [city, setCity] = useState('São Paulo, SP'), [scope, setScope] = useState('Residência Completa')
  useEffect(() => {
    if (!open) return
    const key = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    document.addEventListener('keydown', key); document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', key); document.body.style.overflow = '' }
  }, [open, onClose])
  const submit = (event: FormEvent) => {
    event.preventDefault()
    const message = `Olá! Gostaria de iniciar uma conversa sobre um projeto.\\nNome / escritório: ${name}\\nCidade: ${city}\\nEscopo: ${scope}`
    window.open(whatsappUrl(message), '_blank', 'noopener,noreferrer')
    onClose()
  }
  return <AnimatePresence>{open && <motion.div className="modal-backdrop briefing-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) onClose() }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
    <motion.div className="briefing-modal" role="dialog" aria-modal="true" initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 12, opacity: 0 }}>
      <div className="modal-top"><span className="eyebrow copper">Atendimento Sob Medida</span><button className="close-button" onClick={onClose} aria-label="Fechar"><X size={18} /></button></div>
      <h3>Iniciar conversa sobre projeto</h3><p className="briefing-intro">Preencha os dados essenciais para agendar uma reunião técnica com nossa equipe de marcenaria.</p>
      <form onSubmit={submit}>
        <label>Nome ou Escritório de Arquitetura<input required value={name} onChange={e => setName(e.target.value)} placeholder="Ex: Arq. Helena Vasconcelos" /></label>
        <div className="form-row"><label>Cidade / Estado<input required value={city} onChange={e => setCity(e.target.value)} /></label><label>Escopo Principal<select value={scope} onChange={e => setScope(e.target.value)}><option>Residência Completa</option><option>Cozinha / Área Gourmet</option><option>Closet & Dormitórios</option><option>Peça Autoral Sob Medida</option></select></label></div>
        <button className="button-solid" type="submit">Enviar Solicitação</button>
      </form>
    </motion.div>
  </motion.div>}</AnimatePresence>
}