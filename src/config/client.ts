const urlParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null
const dynamicName = urlParams?.get('nome')?.trim() || 'ATELIÊ VÉRTICE'
const dynamicCity = urlParams?.get('cidade')?.trim() || 'São Paulo, SP'
const dynamicAddress = urlParams?.get('endereco')?.trim() || 'R. dos Pinheiros, 1420 — São Paulo, SP'

export const CLIENT_CONFIG = {
  brand: {
    name: dynamicName,
    subtitle: 'MARCENARIA SOB MEDIDA & ARQUITETURA EM MADEIRA',
    city: dynamicCity,
    address: dynamicAddress,
    email: 'contato@atelievertice.com.br',
    whatsapp: '5511999999999',
    whatsappMessage: 'Olá! Gostaria de conversar sobre um projeto de marcenaria sob medida.',
    instagram: 'https://instagram.com/',
    developmentCredit: 'Arquitetura Digital por Yan Dal Belo'
  },
  theme: {
    bgPrimary: '#F3EFEA',
    bgSurface: '#E6DFD5',
    textPrimary: '#231D18',
    textMuted: '#6F645A',
    accent: '#8B5A36',
    borderSubtle: 'rgba(35, 29, 24, 0.12)'
  },
  hero: {
    eyebrow: 'MARCENARIA SOB MEDIDA • FREIJÓ & NOGUEIRA',
    title: 'A matéria moldada pelo tempo e precisão.',
    locationLine: `Edição Arquitetônica • ${dynamicCity}`,
    instruction: 'Role para explorar ↓',
    fallbackPoster: '/images/hero-cozinha-marcenaria-nogueira.webp',
    technicalCaption: 'Precisão construtiva, continuidade dos veios e matéria natural em equilíbrio.'
  },
  curationA: {
    eyebrow: '01 / Peças Autorais',
    title: 'Curadoria de Formas Puras',
    description: 'Cada peça é executada sob encomenda a partir de lâminas naturais selecionadas manualmente.',
    items: [
      { id: 'aparador', code: 'PEÇA AUTORAL 01', title: 'Aparador Monólito', material: 'FREIJÓ MACIÇO • ENCAIXE ESPIGA', image: '/images/detalhe-gaveteiro-painel-ripado.webp' },
      { id: 'estante', code: 'PEÇA AUTORAL 02', title: 'Estante Suspensa', material: 'CARVALHO NATURAL • LÂMINA SELECIONADA', image: '/images/sala-painel-tv-estante-sob-medida.webp' }
    ]
  },
  signature: {
    eyebrow: '02 / Peça Assinatura & Anatomia',
    title: 'Ilha Esculpida & Painel Ripado Brise',
    instruction: 'Selecione os pontos na imagem para ler a ficha construtiva',
    image: '/images/detalhe-ilha-ripado-encaixes.webp',
    hotspots: [
      { tag: 'DETALHE CONSTRUTIVO 01 • PRECISÃO ESTRUTURAL', title: '01. Junção em Meia-Esquadria', desc: 'Corte a 45° com reforço estrutural oculto e continuidade contínua dos veios da lâmina natural entre o tampo e as laterais.', img: '/images/detalhe-ilha-ripado-encaixes.webp', x: 32, y: 48 },
      { tag: 'DETALHE CONSTRUTIVO 02 • ERGONOMIA TÁTIL', title: '02. Puxador Cavado Contínuo', desc: 'Usinado diretamente na borda maciça com ângulo interno suave ao toque, eliminando ferragens aparentes na fachada.', img: '/images/detalhe-ilha-gavetas-madeira.webp', x: 58, y: 64 },
      { tag: 'DETALHE CONSTRUTIVO 03 • ATMOSFERA NOTURNA', title: '03. Difusor Óptico Oculto', desc: 'Perfil linear fresado no interior do painel ripado com temperatura de cor quente (2700K) sem pontos de LED visíveis.', img: '/images/detalhe-gaveteiro-painel-ripado.webp', x: 74, y: 28 }
    ]
  },
  curationB: {
    eyebrow: '03 / Arquitetura Residencial',
    title: 'Ambientes Integrados',
    description: 'Soluções completas onde marcenaria, iluminação e ergonomia operam em silêncio visual.',
    items: [
      { id: 'closet', code: 'AMBIENTE 01', title: 'Closet Linho & Nogueira', material: 'REVESTIMENTO TÊXTIL • PERFIS EM BRONZE', image: '/images/detalhe-ilha-gavetas-madeira.webp' },
      { id: 'cozinha', code: 'AMBIENTE 02', title: 'Cozinha Gourmet Integrada', material: 'PAINÉIS ESCAMOTEÁVEIS • FERRAGENS OCULTAS', image: '/images/cozinha-integrada-ilha-nogueira.webp' }
    ]
  },
  craft: {
    eyebrow: '04 / O Fazer Artesanal',
    title: 'Rigor técnico em cada etapa de bancada',
    steps: [
      { title: '01. Seleção de Lâminas', description: 'Curadoria de toras certificadas e composição manual dos desenhos dos veios para continuidade visual em todo o ambiente.' },
      { title: '02. Precisão Milimétrica', description: 'Usinagem de alta exatidão combinada a encaixes tradicionais de marcenaria fina e acabamento em verniz fosco acetinado.' },
      { title: '03. Montagem de Ateliê', description: 'Instalação limpa conduzida pelos próprios marceneiros que fabricaram cada módulo, garantindo ajuste fino no local.' }
    ]
  },
  footer: {
    eyebrow: 'Atendimento Exclusivo & Arquitetos',
    title: 'Cada projeto nasce de uma conversa silenciosa com o espaço.',
    cta: 'Iniciar Conversa sobre Projeto'
  }
} as const

export function whatsappUrl(message: string) {
  return `https://wa.me/${CLIENT_CONFIG.brand.whatsapp}?text=${encodeURIComponent(message)}`
}