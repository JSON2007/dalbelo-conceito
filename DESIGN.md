# DESIGN.md — Direção de Arte & Engenharia de Movimento

## Paleta Rústica-Elegante (Tokens Obrigatórios)
- **Fundo Principal (Linho Cru):** `#F3EFEA`
- **Superfície Secundária (Arenito):** `#E6DFD5`
- **Texto e Contraste (Madeira Carbonizada):** `#231D18`
- **Destaque e Interação (Cobre Envelhecido):** `#8B5A36`
- *Proibido:* Preto puro (`#000000`), branco puro (`#FFFFFF`), sombras cinzas pesadas ou gradientes neon.

## Tipografia & Hierarquia
- **Títulos:** *Cormorant Garamond* (editorial, tracking leve, peso regular/médio).
- **Corpo e Fichas Técnicas:** *Plus Jakarta Sans* (limpa, legível, rótulos em caixa alta com `tracking-widest`).

## Layout & Carga Cognitiva
- **Regra de Galeria:** Máximo de **2 peças por vitrine** lado a lado com respiro amplo (`py-24` a `py-32`).
- **Hero (`100dvh`):** Abertura direta, sem obstáculos de rolagem. Vídeo rodando em loop silencioso como atmosfera ou composição editorial dividida com acesso imediato ao acervo.
- **Peça Assinatura & Detalhes Macro:** Manter a foto principal estável (sem zoom exagerado que corte a imagem). Ao clicar num ponto de interesse em `#8B5A36`, abrir uma lâmina lateral *soft-close* exibindo a foto macro `1:1` real (`/webp/macro-01.webp` a `03.webp`) e sua especificação técnica.
- **Minha Seleção (Caderno de Referências):** Usar ícone arquitetônico de marcador (`Bookmark` ou `+`/`✓`) em vez de coração de e-commerce. Ao salvar peças, exibir indicador discreto no topo e abrir gaveta lateral em `#F3EFEA` com opções de compartilhar lista no WhatsApp ou solicitar estudo personalizado.

## Física de Movimento (Estilo Emil Kowalski)
- **Curva Padrão:** `cubic-bezier(0.22, 1, 0.36, 1)` (desaceleração natural, sem *bounce* elástico).
- **Gavetas e Painéis:** Física amortecida estilo corrediça *soft-close*, sempre interrompível se o usuário alternar rapidamente entre itens.
- **Micro-deslocamentos:** Entradas sutis de no máximo `6px` a `8px` na vertical; nunca animar todos os elementos da página ao mesmo tempo.