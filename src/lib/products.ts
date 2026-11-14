export type Product = {
  id: string
  name: string
  level: string
  badge: string
  badgeColor: 'beginner' | 'inter' | 'adv' | 'expert'
  price: number
  duration: string
  description: string
  type: 'karnet' | 'voucher'
}

export const KARNETY: Product[] = [
  {
    id: 'karnet-p0',
    name: 'Karnet P0 — Starter',
    level: 'P0',
    badge: 'P0',
    badgeColor: 'beginner',
    price: 80,
    duration: '2 miesiące',
    description: 'Idealny na start — kurs wprowadzający dla zupełnych początkujących.',
    type: 'karnet',
  },
  {
    id: 'karnet-p1',
    name: 'Karnet P1 — Podstawowy',
    level: 'P1',
    badge: 'P1',
    badgeColor: 'beginner',
    price: 100,
    duration: '4 miesiące',
    description: 'Poziom podstawowy — budujesz fundament kroków i rytmu.',
    type: 'karnet',
  },
  {
    id: 'karnet-p2',
    name: 'Karnet P2 — Podstawowy+',
    level: 'P2',
    badge: 'P2',
    badgeColor: 'inter',
    price: 100,
    duration: '3 miesiące',
    description: 'Rozwijasz technikę i repertuar figur.',
    type: 'karnet',
  },
  {
    id: 'karnet-p3',
    name: 'Karnet P3 — Podstawowy++',
    level: 'P3',
    badge: 'P3',
    badgeColor: 'inter',
    price: 100,
    duration: '3 miesiące',
    description: 'Płynność ruchu i pierwsze połączenia improwizowane.',
    type: 'karnet',
  },
  {
    id: 'karnet-s1',
    name: 'Karnet S1 — Średniozaawansowany',
    level: 'S1',
    badge: 'S1',
    badgeColor: 'adv',
    price: 130,
    duration: 'rok',
    description: 'Muzyczność, improwizacja, prowadzenie i podążanie.',
    type: 'karnet',
  },
  {
    id: 'karnet-s2',
    name: 'Karnet S2 — Średniozaawansowany+',
    level: 'S2',
    badge: 'S2',
    badgeColor: 'adv',
    price: 130,
    duration: 'rok',
    description: 'Zaawansowane figury i stylizacja tańca.',
    type: 'karnet',
  },
  {
    id: 'karnet-z1',
    name: 'Karnet Z1 — Zaawansowany',
    level: 'Z1',
    badge: 'Z1',
    badgeColor: 'expert',
    price: 130,
    duration: 'rok',
    description: 'Najwyższy poziom — choreografie i performance.',
    type: 'karnet',
  },
]

export const VOUCHERY: Product[] = [
  {
    id: 'voucher-30',
    name: 'Voucher 30 zł',
    level: '',
    badge: '🎁',
    badgeColor: 'beginner',
    price: 30,
    duration: '6 miesięcy',
    description: 'Idealny do sprawdzenia czy taniec to coś dla Ciebie lub bliskiej osoby.',
    type: 'voucher',
  },
  {
    id: 'voucher-50',
    name: 'Voucher 50 zł',
    level: '',
    badge: '🎁',
    badgeColor: 'beginner',
    price: 50,
    duration: '6 miesięcy',
    description: 'Na pojedyncze zajęcia lub warsztat.',
    type: 'voucher',
  },
  {
    id: 'voucher-100',
    name: 'Voucher 100 zł',
    level: '',
    badge: '🎁',
    badgeColor: 'beginner',
    price: 100,
    duration: '6 miesięcy',
    description: 'Pełny karnet miesięczny na wybrany kurs.',
    type: 'voucher',
  },
  {
    id: 'voucher-personalizowany',
    name: 'Voucher Personalizowany',
    level: '',
    badge: '✨',
    badgeColor: 'adv',
    price: 140,
    duration: '6 miesięcy',
    description: 'Voucher 100 zł + imienna karta z dedykacją (+40 zł). Piękny prezent.',
    type: 'voucher',
  },
]

export const ALL_PRODUCTS = [...KARNETY, ...VOUCHERY]
