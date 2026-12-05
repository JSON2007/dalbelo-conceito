# Ateliê Vértice — Minha seleção

## Funcionalidades adicionadas
- Favoritar e remover projetos pelas miniaturas e pela ficha ampliada.
- Painel lateral "Minha seleção" com os projetos guardados.
- Persistência local via `localStorage` (sem conta, API ou banco de dados).
- Compartilhamento de projeto pela API nativa do dispositivo; fallback para copiar o link.
- Compartilhamento da seleção pelo WhatsApp com links diretos para cada projeto.
- Links compartilhados abrem a ficha do projeto correspondente via hash `#projeto-id`.

## Observações
- Os favoritos ficam no navegador e dispositivo usados pelo visitante.
- Limpar os dados do navegador pode apagar os favoritos.
- A partilha nativa depende do suporte do navegador/dispositivo.
- O catálogo e as imagens continuam sendo os arquivos estáticos já existentes no projeto.
