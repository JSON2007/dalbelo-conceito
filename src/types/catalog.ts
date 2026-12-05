export type PieceId = 'aparador' | 'estante' | 'closet' | 'cozinha'

export interface CatalogPiece {
  id: PieceId
  code: string
  title: string
  subtitle: string
  description: string
  wood: string
  finish: string
  image: string
  woodImage: string
}

export interface HeroManifest {
  frameCount: number
  frames: string[]
}

export interface Hotspot {
  tag: string
  title: string
  desc: string
  img: string
  x: number
  y: number
}