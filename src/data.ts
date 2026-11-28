export type StyleKey = 'curly' | 'body-wave' | 'straight' | 'bob' | 'colored'
export type Category = 'hair' | 'skin' | 'lips'

export type Product = {
  id: string
  name: string
  price: number
  image: string
  category: Category
  style?: StyleKey
  tag?: string
  rating: number
  reviews: number
  blurb: string
  details: string[]
}

export const products: Product[] = [
  {
    id: 'pink-lady',
    name: 'Pink Lady Bouncy Curl',
    price: 1850,
    image: '/img/wig-pink.jpg',
    category: 'hair',
    style: 'curly',
    tag: 'New',
    rating: 4.9,
    reviews: 12,
    blurb: 'A playful pastel curl with real bounce — soft, light and heat-friendly.',
    details: ['20" curly frontal', '150% density, pre-plucked', 'Heat-friendly fibre'],
  },
  {
    id: 'cinnamon-wave',
    name: 'Cinnamon Deep Wave',
    price: 3100,
    image: '/img/wig-cinnamon.jpg',
    category: 'hair',
    style: 'body-wave',
    tag: 'Bestseller',
    rating: 4.8,
    reviews: 34,
    blurb: 'Deep, glossy waves that fall softly and hold their shape all day.',
    details: ['26" deep wave frontal', '180% density', 'HD lace, glueless fit'],
  },
  {
    id: 'honey-layers',
    name: 'Honey Blonde Layers',
    price: 2750,
    image: '/img/wig-blonde.jpg',
    category: 'hair',
    style: 'colored',
    rating: 4.9,
    reviews: 21,
    blurb: 'Sun-lit honey blonde with face-framing layers that move.',
    details: ['24" layered frontal', 'Colour 27/613 blend', 'Heat-friendly fibre'],
  },
  {
    id: 'cherry-straight',
    name: 'Cherry Bone Straight',
    price: 2600,
    image: '/img/wig-cherry.jpg',
    category: 'hair',
    style: 'straight',
    tag: 'New',
    rating: 4.8,
    reviews: 18,
    blurb: 'Glass-sleek bone straight in a deep cherry red.',
    details: ['30" bone straight', '200% density', 'Melted HD lace'],
  },
  {
    id: 'silk-bob',
    name: 'Silk Bob',
    price: 2100,
    image: '/img/bob.jpg',
    category: 'hair',
    style: 'bob',
    rating: 4.9,
    reviews: 27,
    blurb: 'A blunt, chin-grazing bob with a mirror-smooth finish.',
    details: ['12" blunt cut bob', '160% density', 'Glueless adjustable band'],
  },
  {
    id: 'glass-gloss',
    name: 'Glass Lip Gloss',
    price: 140,
    image: '/img/gloss.jpg',
    category: 'lips',
    rating: 4.9,
    reviews: 38,
    blurb: 'Clear pink shine, no stick — a hint of tint with a glass finish.',
    details: ['Sheer rose tint', 'Non-sticky formula', 'Vitamin E + squalane'],
  },
  {
    id: 'dew-serum',
    name: 'Dew Drop Serum',
    price: 320,
    image: '/img/serum.jpg',
    category: 'skin',
    tag: 'Bestseller',
    rating: 4.8,
    reviews: 61,
    blurb: 'A lightweight hydration serum for a soft, dewy finish.',
    details: ['Hyaluronic acid + niacinamide', 'Fragrance-free', '30 ml'],
  },
  {
    id: 'cleanse-duo',
    name: 'Cleanse & Glow Duo',
    price: 460,
    image: '/img/skincare-duo.jpg',
    category: 'skin',
    rating: 4.9,
    reviews: 44,
    blurb: 'The everyday pair: a gentle gel cleanser and a glow serum.',
    details: ['Gentle gel cleanser 150 ml', 'Glow serum 30 ml', 'For all skin types'],
  },
]

export const styleFilters: { key: StyleKey | 'all'; label: string; image?: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'curly', label: 'Curly', image: '/img/wig-pink.jpg' },
  { key: 'body-wave', label: 'Body wave', image: '/img/wig-cinnamon.jpg' },
  { key: 'straight', label: 'Straight', image: '/img/wig-cherry.jpg' },
  { key: 'colored', label: 'Colored', image: '/img/wig-blonde.jpg' },
  { key: 'bob', label: 'Bob', image: '/img/bob.jpg' },
]
