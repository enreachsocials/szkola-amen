'use client'

import { useState, useEffect } from 'react'
import { supabase, supabaseReady } from '@/lib/supabase'
import type { Session } from '@supabase/supabase-js'
import styles from './panel.module.css'

const ADMIN_EMAIL = 'kontakt.amen@gmail.com'

export default function PanelPage() {
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setLoading(false)
    })
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, s) => {
      setSession(s)
    })
    return () => subscription.unsubscribe()
  }, [])

  if (!supabaseReady) return (
    <div className={styles.page}>
      <div className={styles.denied}>
        <h2>Supabase niekonfigurowany</h2>
        <p>Dodaj klucze Supabase do <code>.env.local</code> i uruchom serwer ponownie.<br/>
        Sprawdź plik <code>.env.local.example</code> po instrukcje.</p>
      </div>
    </div>
  )

  if (loading) return <div className={styles.loading}>Ładowanie…</div>

  if (!session) return <LoginView />

  if (session.user.email !== ADMIN_EMAIL) {
    return (
      <div className={styles.page}>
        <div className={styles.denied}>
          <h2>Brak dostępu</h2>
          <p>Ten panel jest dostępny tylko dla administratora.</p>
          <button onClick={() => supabase.auth.signOut()} className={styles.btnLogout}>
            Wyloguj
          </button>
        </div>
      </div>
    )
  }

  return <Dashboard session={session} />
}

function LoginView() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) setError('Nieprawidłowy e-mail lub hasło.')
    setLoading(false)
  }

  return (
    <div className={styles.page}>
      <div className={styles.loginBox}>
        <div className={styles.logoMark}>Amen!</div>
        <h1>Panel administratora</h1>
        <p className={styles.sub}>Zaloguj się, aby zobaczyć zamówienia.</p>
        <form onSubmit={handleLogin} className={styles.form}>
          <label>
            E-mail
            <input
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="kontakt.amen@gmail.com"
              autoComplete="email"
            />
          </label>
          <label>
            Hasło
            <input
              type="password"
              required
              value={password}
              onChange={e => setPassword(e.target.value)}
              autoComplete="current-password"
            />
          </label>
          {error && <p className={styles.error}>{error}</p>}
          <button type="submit" className={styles.btnLogin} disabled={loading}>
            {loading ? 'Logowanie…' : 'Zaloguj się'}
          </button>
        </form>
      </div>
    </div>
  )
}

type Order = {
  id: string
  created_at: string
  customer_name: string
  customer_email: string
  product_id: string
  product_name: string
  amount: number
  status: 'pending' | 'paid' | 'cancelled'
  p24_token: string | null
}

function Dashboard({ session }: { session: Session }) {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | 'pending' | 'paid' | 'cancelled'>('all')

  useEffect(() => {
    supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        setOrders(data ?? [])
        setLoading(false)
      })
  }, [])

  const filtered = filter === 'all' ? orders : orders.filter(o => o.status === filter)

  const stats = {
    total: orders.length,
    paid: orders.filter(o => o.status === 'paid').length,
    pending: orders.filter(o => o.status === 'pending').length,
    revenue: orders.filter(o => o.status === 'paid').reduce((s, o) => s + o.amount, 0),
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div>
            <span className={styles.logoSmall}>Amen!</span>
            <span className={styles.headerTitle}>Panel zamówień</span>
          </div>
          <div className={styles.headerRight}>
            <span className={styles.adminEmail}>{session.user.email}</span>
            <button onClick={() => supabase.auth.signOut()} className={styles.btnLogout}>
              Wyloguj
            </button>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.stats}>
          <StatCard label="Wszystkich zamówień" value={stats.total} />
          <StatCard label="Opłaconych" value={stats.paid} accent />
          <StatCard label="Oczekujących" value={stats.pending} />
          <StatCard label="Przychód" value={`${stats.revenue} zł`} accent />
        </div>

        <div className={styles.tableSection}>
          <div className={styles.tableHeader}>
            <h2>Zamówienia</h2>
            <div className={styles.filters}>
              {(['all', 'paid', 'pending', 'cancelled'] as const).map(f => (
                <button
                  key={f}
                  className={`${styles.filterBtn} ${filter === f ? styles.filterActive : ''}`}
                  onClick={() => setFilter(f)}
                >
                  {f === 'all' ? 'Wszystkie' : f === 'paid' ? 'Opłacone' : f === 'pending' ? 'Oczekujące' : 'Anulowane'}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <p className={styles.empty}>Ładowanie zamówień…</p>
          ) : filtered.length === 0 ? (
            <p className={styles.empty}>Brak zamówień.</p>
          ) : (
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Data</th>
                    <th>Klient</th>
                    <th>Produkt</th>
                    <th>Kwota</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(order => (
                    <tr key={order.id}>
                      <td className={styles.date}>
                        {new Date(order.created_at).toLocaleDateString('pl-PL')}
                      </td>
                      <td>
                        <div className={styles.customerName}>{order.customer_name}</div>
                        <div className={styles.customerEmail}>{order.customer_email}</div>
                      </td>
                      <td>{order.product_name}</td>
                      <td className={styles.amount}>{order.amount} zł</td>
                      <td><StatusBadge status={order.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

function StatCard({ label, value, accent }: { label: string; value: string | number; accent?: boolean }) {
  return (
    <div className={`${styles.statCard} ${accent ? styles.statAccent : ''}`}>
      <div className={styles.statValue}>{value}</div>
      <div className={styles.statLabel}>{label}</div>
    </div>
  )
}

function StatusBadge({ status }: { status: Order['status'] }) {
  const map = {
    paid: { label: 'Opłacone', cls: styles.statusPaid },
    pending: { label: 'Oczekuje', cls: styles.statusPending },
    cancelled: { label: 'Anulowane', cls: styles.statusCancelled },
  }
  const { label, cls } = map[status]
  return <span className={`${styles.statusBadge} ${cls}`}>{label}</span>
}
