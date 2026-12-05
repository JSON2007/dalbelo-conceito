# AGENTS.md — Ateliê Vértice (Marcenaria Sob Medida High-Ticket)

## Stack & Estrutura
- React + TypeScript + Vite + Tailwind CSS + Framer Motion + Lenis + Lucide React.
- Configuração centralizada da marca, paleta e catálogo em `src/config/client.ts`.
- Mídias otimizadas em `public/webp/`:
  - Vídeos ambiente/loop ou frames em `public/webp/frames/hero/` e `public/webp/frames/signature/`.
  - Fotos macro 1:1 dos detalhes em `public/webp/macro-01.webp`, `macro-02.webp` e `macro-03.webp`.

## Regras de Arquitetura e Performance
1. **Fluxo de Scroll Livre (Crítico):** Nunca use bloqueios de scroll (`200vh+` sticky scrubbing) que travem a rolagem natural da página. O Hero deve ocupar `100dvh` com entrada direta e fluidez imediata.
2. **Estado Sem Backend (`Minha seleção`):** Gerenciar favoritos do visitante via `localStorage` + sincronização opcional por URL query string (`?selecao=id1,id2`) e geração de mensagem formatada para `wa.me`.
3. **Economia de Renderização:** Animar exclusivamente propriedades aceleradas por GPU (`transform`, `opacity`). Zero layout shift (`CLS = 0`).
4. **Mobile First Real:** Usar `100dvh` em vez de `100vh`, respeitar `safe-area-inset` nas gavetas e aplicar feedback tátil sutil (`active:scale-[0.98]`).