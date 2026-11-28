'use client'

import { useState } from 'react'
import { KARNETY, VOUCHERY, Product } from '@/lib/products'
import styles from './sklep.module.css'

const COURSE_GROUPS: { label: string; emoji: string; prefix: string }[] = [
  { label: 'Taniec użytkowy', emoji: '💃', prefix: 'taniec-uzytkowy' },
  { label: 'Bachata', emoji: '🌹', prefix: 'bachata' },
  { label: 'Latino Solo', emoji: '🎶', prefix: 'latino-solo' },
  { label: 'Salsa Rueda', emoji: '🕺', prefix: 'salsa-rueda' },
  { label: 'Walc angielski i wiedeński', emoji: '🎩', prefix: 'walc' },
  { label: 'Step Dance', emoji: '👟', prefix: 'step-dance' },
]

export default function SklepPage() {
  const [tab, setTab] = useState<'karnety' | 'vouchery'>('karnety')
  const [selected, setSelected] = useState<Product | null>(null)
  const [openGroup, setOpenGroup] = useState<string | null>('taniec-uzytkowy')

  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.container}>
          <span className={styles.label}>Sklep</span>
          <h1>Kup karnet lub voucher</h1>
          <p>Karnet miesięczny = 4 zajęcia, raz w tygodniu. Płatność online — Przelewy24.</p>
        </div>
      </header>

      <section className={styles.section}>
        <div className={styles.container}>

          <div className={styles.tabs}>
            <button
              className={`${styles.tab} ${tab === 'karnety' ? styles.active : ''}`}
              onClick={() => setTab('karnety')}
            >
              🎓 Karnety kursowe
            </button>
            <button
              className={`${styles.tab} ${tab === 'vouchery' ? styles.active : ''}`}
              onClick={() => setTab('vouchery')}
            >
              🎁 Vouchery
            </button>
          </div>

          {tab === 'karnety' && (
            <div className={styles.accordion}>
              {COURSE_GROUPS.map(group => {
                const products = KARNETY.filter(p => p.id.startsWith(group.prefix))
                if (products.length === 0) return null
                const isOpen = openGroup === group.prefix
                return (
                  <div key={group.prefix} className={`${styles.accItem} ${isOpen ? styles.accOpen : ''}`}>
                    <button
                      className={styles.accHeader}
                      onClick={() => setOpenGroup(isOpen ? null : group.prefix)}
                    >
                      <span className={styles.accEmoji}>{group.emoji}</span>
                      <span className={styles.accLabel}>{group.label}</span>
                      <span className={styles.accCount}>{products.length} {products.length === 1 ? 'poziom' : 'poziomy'}</span>
                      <span className={styles.accChevron}>{isOpen ? '▲' : '▼'}</span>
                    </button>
                    {isOpen && (
                      <div className={styles.accBody}>
                        {products.map(p => (
                          <LevelRow key={p.id} product={p} onBuy={() => setSelected(p)} />
                        ))}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}

          {tab === 'vouchery' && (
            <div className={styles.grid}>
              {VOUCHERY.map(p => (
                <ProductCard key={p.id} product={p} onBuy={() => setSelected(p)} />
              ))}
            </div>
          )}

          <div className={styles.note}>
            <strong>💳 Masz Multisport, Medicover Sport lub FitProfit?</strong> Skontaktuj się z nami —{' '}
            <a href="mailto:kontakt.amen@gmail.com">kontakt.amen@gmail.com</a>
          </div>

        </div>
      </section>

      {selected && (
        <CheckoutModal product={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  )
}

function LevelRow({ product, onBuy }: { product: Product; onBuy: () => void }) {
  return (
    <div className={styles.levelRow}>
      <span className={`${styles.badge} ${styles[product.badgeColor]}`}>{product.badge}</span>
      <div className={styles.levelInfo}>
        <span className={styles.levelName}>{product.name}</span>
        <span className={styles.levelDesc}>{product.description}</span>
      </div>
      <span className={styles.levelDuration}>{product.duration}</span>
      <span className={styles.levelPrice}>{product.price} zł<span className={styles.priceSub}>/mies.</span></span>
      <button className={styles.btnBuy} onClick={onBuy}>Kup →</button>
    </div>
  )
}

function ProductCard({ product, onBuy }: { product: Product; onBuy: () => void }) {
  return (
    <div className={styles.card}>
      <div className={styles.cardTop}>
        <span className={`${styles.badge} ${styles[product.badgeColor]}`}>
          {product.badge}
        </span>
        <span className={styles.duration}>{product.duration}</span>
      </div>
      <h3 className={styles.cardName}>{product.name}</h3>
      <p className={styles.cardDesc}>{product.description}</p>
      <div className={styles.cardBottom}>
        <span className={styles.price}>{product.price} zł<span className={styles.priceSub}>/mies.</span></span>
        <button className={styles.btnBuy} onClick={onBuy}>
          Kup →
        </button>
      </div>
    </div>
  )
}

function CheckoutModal({ product, onClose }: { product: Product; onClose: () => void }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: product.id, name, email }),
      })
      const data = await res.json()
      if (data.redirectUrl) {
        window.location.href = data.redirectUrl
      } else {
        setError(data.error || 'Błąd — spróbuj ponownie.')
      }
    } catch {
      setError('Błąd połączenia — spróbuj ponownie.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <button className={styles.close} onClick={onClose}>✕</button>
        <h2>Zakup: {product.name}</h2>
        <p className={styles.modalPrice}>{product.price} zł</p>
        <form onSubmit={handleSubmit} className={styles.form}>
          <label>
            Imię i nazwisko
            <input
              required
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Jan Kowalski"
            />
          </label>
          <label>
            E-mail
            <input
              required
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="jan@example.com"
            />
          </label>
          {error && <p className={styles.error}>{error}</p>}
          <div className={styles.comingSoon}>
            🚧 Płatności online wkrótce — trwa konfiguracja Przelewy24.
            <br />
            Na razie: przelew bankowy na konto Mateusz Zapart, tytuł: <em>{product.name}</em>.
          </div>
          <button type="submit" className={styles.btnSubmit} disabled={loading}>
            {loading ? 'Przekierowuję…' : `Zapłać ${product.price} zł →`}
          </button>
        </form>
      </div>
    </div>
  )
}
