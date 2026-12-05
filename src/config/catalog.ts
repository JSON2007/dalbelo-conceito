import type { CatalogPiece } from '../types/catalog'

export const CATALOG: Record<string, CatalogPiece> = {
  aparador: {
    id: 'aparador', code: 'PEÇA AUTORAL 01 • CURADORIA DUPLA A', title: 'Aparador Monólito',
    subtitle: 'FREIJÓ MACIÇO • ENCAIXE ESPIGA',
    description: 'Volume puro apoiado sobre base recuada, construído com pranchas selecionadas de freijó e gavetas internas com corrediças ocultas.',
    wood: 'Freijó Brasileiro Certificado', finish: 'Verniz Poliuretano Fosco Natural',
    image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1200&q=85', woodImage: '/images/detalhe-gaveteiro-painel-ripado.webp'
  },
  estante: {
    id: 'estante', code: 'PEÇA AUTORAL 02 • CURADORIA DUPLA A', title: 'Estante Suspensa',
    subtitle: 'CARVALHO NATURAL • LÂMINA SELECIONADA',
    description: 'Prateleiras esbeltas com alma estrutural metálica oculta que permite vãos livres extensos sem flexão ao longo dos anos.',
    wood: 'Carvalho Europeu Natural', finish: 'Óleo Natural & Cera de Abelha',
    image: '/images/sala-painel-tv-estante-sob-medida.webp', woodImage: '/images/detalhe-ilha-ripado-encaixes.webp'
  },
  closet: {
    id: 'closet', code: 'AMBIENTE 01 • CURADORIA DUPLA B', title: 'Closet Linho & Nogueira',
    subtitle: 'REVESTIMENTO TÊXTIL • PERFIS EM BRONZE',
    description: 'Internos revestidos em melamina com trama de linho natural, divisórias em nogueira americana e iluminação acionada por sensor de abertura.',
    wood: 'Nogueira Americana & Linho Cru', finish: 'Acetinado de Toque Seco',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85', woodImage: '/images/detalhe-ilha-gavetas-madeira.webp'
  },
  cozinha: {
    id: 'cozinha', code: 'AMBIENTE 02 • CURADORIA DUPLA B', title: 'Cozinha Gourmet Integrada',
    subtitle: 'PAINÉIS ESCAMOTEÁVEIS • FERRAGENS OCULTAS',
    description: 'Portas piso-teto com sistema retrátil que oculta a bancada de preparo quando o espaço está integrado à sala de estar.',
    wood: 'Tauari Natural & Laca Mineral', finish: 'Proteção Hidrorrepelente Fosca',
    image: '/images/cozinha-integrada-ilha-nogueira.webp', woodImage: '/images/detalhe-ilha-ripado-encaixes.webp'
  }
}