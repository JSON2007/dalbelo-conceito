import { CLIENT_CONFIG } from '../config/client'
export default function AtelierCraft() {
  return <section id="processo" className="craft section-space">
    <div className="content-width">
      <div className="craft-heading"><span className="eyebrow copper">{CLIENT_CONFIG.craft.eyebrow}</span><h2>{CLIENT_CONFIG.craft.title}</h2></div>
      <div className="craft-grid">{CLIENT_CONFIG.craft.steps.map(step => <article key={step.title}><span className="eyebrow copper">{step.title}</span><p>{step.description}</p></article>)}</div>
    </div>
  </section>
}