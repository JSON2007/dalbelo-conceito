# ATELIÊ VÉRTICE — React

Template React + TypeScript + Vite + Tailwind CSS + Framer Motion + Lenis.

## Requisitos
- Node.js 18.18+ (recomendado Node 20)
- npm

## Instalação
```bash
npm install
npm run dev
```

Abra o endereço local exibido pelo Vite (normalmente http://localhost:5173).

## Build de produção
```bash
npm run build
npm run preview
```

## Personalização do cliente
Edite `src/config/client.ts` para alterar marca, contatos, paleta, textos e imagens.
Os dados técnicos das peças ficam em `src/config/catalog.ts`.

## Hero com sequência de frames
O Hero já funciona com imagem de fallback. Para ativar o scroll-scrubbing, coloque os frames WebP em `public/images/hero/` e preencha `src/config/hero-manifest.json`:
```json
{
  "frameCount": 3,
  "frames": ["/images/hero/frame-001.webp", "/images/hero/frame-002.webp", "/images/hero/frame-003.webp"]
}
```
Os frames são desenhados no canvas conforme o progresso do scroll. O manifesto inicial vem vazio para manter a imagem original como fallback.

## Observações
- O briefing abre o WhatsApp com os dados preenchidos. Substitua `brand.whatsapp` em `client.ts` pelo número real, com código do país e DDD, apenas dígitos.
- As imagens de demonstração usam URLs do Unsplash presentes no protótipo de referência.
- O link “Explorar acervo completo” permanece como aviso demonstrativo, conforme o HTML de referência; a rota `/acervo` pode ser implementada depois.
