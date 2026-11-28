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
  // ── Taniec użytkowy ──────────────────────────────────────
  {
    id: 'taniec-uzytkowy-p0',
    name: 'Taniec użytkowy P0',
    level: 'P0', badge: 'P0', badgeColor: 'beginner',
    price: 100, duration: '2 miesiące',
    description: 'Zupełny start — podstawowe kroki, rytm i prowadzenie w parach.',
    type: 'karnet',
  },
  {
    id: 'taniec-uzytkowy-p1',
    name: 'Taniec użytkowy P1',
    level: 'P1', badge: 'P1', badgeColor: 'beginner',
    price: 125, duration: '4 miesiące',
    description: 'Budujesz fundament figur i swobodę w prowadzeniu.',
    type: 'karnet',
  },
  {
    id: 'taniec-uzytkowy-p3',
    name: 'Taniec użytkowy P3',
    level: 'P3', badge: 'P3', badgeColor: 'inter',
    price: 125, duration: '3 miesiące',
    description: 'Płynność ruchu, większy repertuar figur i improwizacja.',
    type: 'karnet',
  },
  {
    id: 'taniec-uzytkowy-s1',
    name: 'Taniec użytkowy S1',
    level: 'S1', badge: 'S1', badgeColor: 'adv',
    price: 160, duration: 'rok',
    description: 'Muzyczność, stylizacja i zaawansowane prowadzenie.',
    type: 'karnet',
  },

  // ── Bachata ──────────────────────────────────────────────
  {
    id: 'bachata-p0',
    name: 'Bachata P0',
    level: 'P0', badge: 'P0', badgeColor: 'beginner',
    price: 100, duration: '2 miesiące',
    description: 'Podstawy bachaty — krok podstawowy, rytm i muzyczność.',
    type: 'karnet',
  },
  {
    id: 'bachata-p3',
    name: 'Bachata P3',
    level: 'P3', badge: 'P3', badgeColor: 'inter',
    price: 125, duration: '3 miesiące',
    description: 'Zaawansowane figury bachaty, improwizacja i styl.',
    type: 'karnet',
  },
  {
    id: 'bachata-intensywna-p0',
    name: 'Bachata intensywna P0',
    level: 'P0', badge: 'P0', badgeColor: 'beginner',
    price: 100, duration: '2 miesiące',
    description: 'Skrócony, intensywny kurs dla początkujących — szybszy postęp w krótszym czasie.',
    type: 'karnet',
  },

  // ── Latino Solo ──────────────────────────────────────────
  {
    id: 'latino-solo-p0p1',
    name: 'Latino Solo P0/P1',
    level: 'P0/P1', badge: 'P0/P1', badgeColor: 'beginner',
    price: 100, duration: '2–4 miesiące',
    description: 'Taniec solo w rytmach latino — salsa, cumbia, merengue od podstaw.',
    type: 'karnet',
  },
  {
    id: 'latino-solo-p2',
    name: 'Latino Solo P2',
    level: 'P2', badge: 'P2', badgeColor: 'inter',
    price: 125, duration: '3 miesiące',
    description: 'Rozwijasz technikę i choreografię w stylach latino.',
    type: 'karnet',
  },

  // ── Salsa Rueda ──────────────────────────────────────────
  {
    id: 'salsa-rueda-p0',
    name: 'Salsa Rueda P0',
    level: 'P0', badge: 'P0', badgeColor: 'beginner',
    price: 100, duration: '2 miesiące',
    description: 'Salsa w kole — taniec grupowy pełen energii i zabawy.',
    type: 'karnet',
  },

  // ── Walc angielski i wiedeński ───────────────────────────
  {
    id: 'walc-p0',
    name: 'Walc angielski i wiedeński P0',
    level: 'P0', badge: 'P0', badgeColor: 'beginner',
    price: 100, duration: '2 miesiące',
    description: 'Klasyczny walc angielski i wiedeński — elegancja i gracja od podstaw.',
    type: 'karnet',
  },

  // ── Step Dance ───────────────────────────────────────────
  {
    id: 'step-dance-p0',
    name: 'Step Dance P0',
    level: 'P0', badge: 'P0', badgeColor: 'beginner',
    price: 100, duration: '2 miesiące',
    description: 'Step dance — rytmiczny taniec stóp, koordynacja i muzyczność.',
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
