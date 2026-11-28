import { useEffect, useState, type ChangeEvent, type CSSProperties, type FormEvent } from 'react'
import { products, styleFilters, type Category, type Product, type StyleKey } from './data'

const ghc = (n: number) => `GH₵${n.toLocaleString('en-GH')}`

const scrollToId = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

/* ---------- icons ---------- */

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

const BagIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5.8 7.4h12.4l1.1 12a1.6 1.6 0 0 1-1.6 1.8H6.3a1.6 1.6 0 0 1-1.6-1.8l1.1-12Z" {...stroke} />
    <path d="M9.2 9.6V6.4a2.8 2.8 0 0 1 5.6 0v3.2" {...stroke} />
  </svg>
)

const HeartIcon = ({ filled }: { filled?: boolean }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path
      d="M12 20.1S4.6 15.7 4.6 10.8A4.2 4.2 0 0 1 12 8a4.2 4.2 0 0 1 7.4 2.8c0 4.9-7.4 9.3-7.4 9.3Z"
      {...stroke}
      fill={filled ? 'currentColor' : 'none'}
    />
  </svg>
)

const CloseIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M6 6l12 12M18 6L6 18" {...stroke} />
  </svg>
)

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="arrow">
    <path d="M4 12h15" {...stroke} />
    <path d="m13 6 6 6-6 6" {...stroke} />
  </svg>
)

const PlusIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 6v12M6 12h12" {...stroke} />
  </svg>
)

const MinusIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M6 12h12" {...stroke} />
  </svg>
)

const HomeIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 10.6 12 4l8 6.6V20a1 1 0 0 1-1 1h-4.2v-6.2H9.2V21H5a1 1 0 0 1-1-1v-9.4Z" {...stroke} />
  </svg>
)

const ShopIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <rect x="3.6" y="3.6" width="7" height="7" rx="1.6" {...stroke} />
    <rect x="13.4" y="3.6" width="7" height="7" rx="1.6" {...stroke} />
    <rect x="3.6" y="13.4" width="7" height="7" rx="1.6" {...stroke} />
    <rect x="13.4" y="13.4" width="7" height="7" rx="1.6" {...stroke} />
  </svg>
)

const CalendarIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <rect x="3.8" y="5.4" width="16.4" height="15" rx="2.6" {...stroke} />
    <path d="M3.8 10.2h16.4M8.6 3.2v3.8M15.4 3.2v3.8" {...stroke} />
  </svg>
)

const SunIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="4.1" {...stroke} />
    <path d="M12 3.2v2M12 18.8v2M3.2 12h2M18.8 12h2M5.7 5.7l1.4 1.4M16.9 16.9l1.4 1.4M18.3 5.7l-1.4 1.4M7.1 16.9l-1.4 1.4" {...stroke} />
  </svg>
)

const MoonIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M20 14.6A8.2 8.2 0 0 1 9.4 4a8.4 8.4 0 1 0 10.6 10.6Z" {...stroke} />
  </svg>
)

/* ---------- scroll reveal ---------- */

function useReveal(deps: unknown[]) {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))
    if (!('IntersectionObserver' in window)) {
      nodes.forEach((n) => n.classList.add('is-in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-in')
          io.unobserve(entry.target)
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    )
    nodes.forEach((n) => {
      if (!n.classList.contains('is-in')) io.observe(n)
    })
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}

/* ---------- booking ---------- */

const services = ['Wig installation', 'Custom wig fitting', 'Colour consultation', 'Skincare consultation']
const slots = ['10:00', '11:30', '13:00', '14:30', '16:00', '17:30']

type Booking = { name: string; phone: string; service: string; date: string; time: string; note: string }

const emptyBooking: Booking = {
  name: '',
  phone: '',
  service: services[0],
  date: '',
  time: slots[0],
  note: '',
}

/* ---------- app ---------- */

type Line = { id: string; qty: number }
type Theme = 'light' | 'dark'

export default function App() {
  const [bag, setBag] = useState<Line[]>([])
  const [wish, setWish] = useState<string[]>([])
  const [filter, setFilter] = useState<'all' | Category>('all')
  const [styleFilter, setStyleFilter] = useState<'all' | StyleKey>('all')
  const [savedOnly, setSavedOnly] = useState(false)
  const [bagOpen, setBagOpen] = useState(false)
  const [quick, setQuick] = useState<Product | null>(null)
  const [toast, setToast] = useState<string | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const [tab, setTab] = useState<'home' | 'shop' | 'saved' | 'book' | 'bag'>('home')
  const [email, setEmail] = useState('')
  const [form, setForm] = useState<Booking>(emptyBooking)
  const [booked, setBooked] = useState<Booking | null>(null)
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = typeof localStorage !== 'undefined' ? localStorage.getItem('silk-theme') : null
    if (saved === 'light' || saved === 'dark') return saved
    return typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light'
  })

  useReveal([filter, styleFilter, savedOnly])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('silk-theme', theme)
    } catch {
      /* private mode — theme still applies for this session */
    }
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#141011' : '#fdf9f7')
  }, [theme])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 2400)
    return () => clearTimeout(t)
  }, [toast])

  useEffect(() => {
    const lock = bagOpen || Boolean(quick)
    document.body.style.overflow = lock ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [bagOpen, quick])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setBagOpen(false)
      setQuick(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const count = bag.reduce((sum, line) => sum + line.qty, 0)
  const bagItems = bag.map((line) => ({
    ...line,
    product: products.find((p) => p.id === line.id)!,
  }))
  const subtotal = bagItems.reduce((sum, line) => sum + line.product.price * line.qty, 0)

  const visible = products.filter(
    (p) =>
      (filter === 'all' || p.category === filter) &&
      (styleFilter === 'all' || p.style === styleFilter) &&
      (!savedOnly || wish.includes(p.id)),
  )

  const goShop = (category: 'all' | Category) => {
    setFilter(category)
    setSavedOnly(false)
    setTab('shop')
    scrollToId('shop')
  }

  const clearFilters = () => {
    setFilter('all')
    setStyleFilter('all')
    setSavedOnly(false)
  }

  const addToBag = (product: Product) => {
    setBag((prev) => {
      const hit = prev.find((line) => line.id === product.id)
      return hit
        ? prev.map((line) => (line.id === product.id ? { ...line, qty: line.qty + 1 } : line))
        : [...prev, { id: product.id, qty: 1 }]
    })
    setToast(`${product.name} added to bag`)
  }

  const changeQty = (id: string, delta: number) =>
    setBag((prev) =>
      prev.map((line) => (line.id === id ? { ...line, qty: line.qty + delta } : line)).filter((l) => l.qty > 0),
    )

  const toggleWish = (id: string) =>
    setWish((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))

  const updateField =
    (key: keyof Booking) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((prev) => ({ ...prev, [key]: e.target.value }))

  const submitBooking = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setBooked({ ...form })
    setToast('Appointment requested')
  }

  const ticker = ['Free delivery over GH₵1,500', '30-day returns', 'Stylists on call, 7 days a week']
  const today = new Date().toISOString().slice(0, 10)
  const bookedDate = booked?.date
    ? new Date(`${booked.date}T00:00:00`).toLocaleDateString('en-GB', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
      })
    : ''

  return (
    <>
      <header className={`hdr${scrolled ? ' is-stuck' : ''}`}>
        <div className="wrap hdr__in">
          <button className="logo" onClick={() => scrollToId('top')} aria-label="silk. — home">
            silk<span>.</span>
          </button>

          <nav className="hdr__nav" aria-label="Shop categories">
            {(['all', 'hair', 'skin', 'lips'] as const).map((c) => (
              <button
                key={c}
                onClick={() => goShop(c)}
                className={filter === c && !savedOnly ? 'is-active' : ''}
              >
                {c === 'all' ? 'Shop all' : c[0].toUpperCase() + c.slice(1)}
              </button>
            ))}
            <a href="#book">Book</a>
          </nav>

          <div className="hdr__actions">
            <button
              className="icon-btn"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            >
              {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
            </button>
            <button
              className="icon-btn"
              onClick={() => {
                setSavedOnly(true)
                setTab('saved')
                scrollToId('shop')
              }}
              aria-label={`Saved items (${wish.length})`}
            >
              <HeartIcon filled={wish.length > 0} />
            </button>
            <button className="icon-btn" onClick={() => setBagOpen(true)} aria-label={`Open bag, ${count} items`}>
              <BagIcon />
              {count > 0 && (
                <span className="badge" key={count}>
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        {/* hero */}
        <section className="hero">
          <div className="wrap hero__grid">
            <div className="hero__media" data-reveal>
              <img src="/img/hero.jpg" alt="Model with glossy, bouncy curls" />
            </div>

            <div className="hero__panel">
              <span className="pill" data-reveal>
                New season
              </span>
              <h1 data-reveal>
                Hair that feels
                <br />
                <em>like you.</em>
              </h1>
              <p className="lede" data-reveal>
                Wigs, bundles and skincare that fit your everyday.
              </p>
              <div className="hero__cta" data-reveal>
                <button className="btn" onClick={() => goShop('all')}>
                  Shop the collection <ArrowIcon />
                </button>
                <a className="btn btn--ghost" href="#book">
                  Book a fitting
                </a>
              </div>
            </div>
          </div>
        </section>

        <div className="ticker" aria-hidden="true">
          <div className="ticker__track">
            {[0, 1].map((group) => (
              <div className="ticker__group" key={group}>
                {ticker.map((item) => (
                  <span key={item}>
                    {item}
                    <i>·</i>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* style rail */}
        <section className="section section--snug">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <h2>Shop by style</h2>
              <button className="link" onClick={clearFilters}>
                See all
              </button>
            </div>

            <div className="rail" role="group" aria-label="Filter by style">
              {styleFilters.map((s) => (
                <button
                  key={s.key}
                  className={`style${styleFilter === s.key ? ' is-active' : ''}`}
                  aria-pressed={styleFilter === s.key}
                  onClick={() => {
                    setStyleFilter(s.key)
                    setSavedOnly(false)
                    scrollToId('shop')
                  }}
                >
                  <span className="style__avatar">
                    {s.image ? <img src={s.image} alt="" loading="lazy" /> : <span className="style__all">✦</span>}
                  </span>
                  <span className="style__label">{s.label}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* promo */}
        <section className="section section--snug">
          <div className="wrap">
            <div className="promo" data-reveal>
              <img className="promo__img" src="/img/promo.jpg" alt="" loading="lazy" />
              <div className="promo__body">
                <p className="eyebrow">New season</p>
                <h2>
                  Pink <em>Season</em>
                </h2>
                <p className="promo__copy">35% off every coloured unit, while stock lasts.</p>
                <button className="btn" onClick={() => goShop('hair')}>
                  Shop now <ArrowIcon />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* products */}
        <section className="section" id="shop">
          <div className="wrap">
            <div className="sec-head sec-head--stack" data-reveal>
              <div>
                <p className="eyebrow">{savedOnly ? 'Your saved pieces' : 'Just in'}</p>
                <h2>{savedOnly ? 'Saved' : 'New arrivals'}</h2>
              </div>
              <div className="chips" role="group" aria-label="Filter by category">
                {(['all', 'hair', 'skin', 'lips'] as const).map((c) => (
                  <button
                    key={c}
                    className={`chip${filter === c ? ' is-active' : ''}`}
                    aria-pressed={filter === c}
                    onClick={() => setFilter(c)}
                  >
                    {c === 'all' ? 'All' : c[0].toUpperCase() + c.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {visible.length === 0 ? (
              <div className="empty" data-reveal>
                <p>Nothing saved here yet.</p>
                <button className="btn btn--ghost" onClick={clearFilters}>
                  Browse everything
                </button>
              </div>
            ) : (
              <div className="grid">
                {visible.map((p, i) => (
                  <article className="card" key={p.id} data-reveal style={{ '--i': i } as unknown as CSSProperties}>
                    <div className="card__media">
                      <button className="card__open" onClick={() => setQuick(p)} aria-label={`View ${p.name}`}>
                        <img src={p.image} alt={p.name} loading="lazy" />
                      </button>
                      {p.tag && <span className="tag">{p.tag}</span>}
                      <button
                        className={`heart${wish.includes(p.id) ? ' is-on' : ''}`}
                        onClick={() => toggleWish(p.id)}
                        aria-pressed={wish.includes(p.id)}
                        aria-label={wish.includes(p.id) ? `Remove ${p.name} from saved` : `Save ${p.name}`}
                      >
                        <HeartIcon filled={wish.includes(p.id)} />
                      </button>
                    </div>
                    <div className="card__body">
                      <h3>{p.name}</h3>
                      <p className="card__price">{ghc(p.price)}</p>
                      <p className="card__rate">
                        ★ {p.rating.toFixed(1)} <span>({p.reviews})</span>
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* care */}
        <section className="section" id="care">
          <div className="wrap">
            <div className="care" data-reveal>
              <p className="eyebrow">Our promise</p>
              <h2>
                Simple care.
                <br />
                <em>Lasting confidence.</em>
              </h2>
              <p className="care__copy">
                Fewer, better pieces — hair that behaves and skin that glows, without the fuss.
              </p>
              <ul className="care__points">
                <li>
                  <strong>Gentle formulas</strong>
                  <span>Kind to hair and skin.</span>
                </li>
                <li>
                  <strong>Real results</strong>
                  <span>You can see and feel.</span>
                </li>
                <li>
                  <strong>Made for you</strong>
                  <span>Everyday, not occasional.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* booking */}
        <section className="section" id="book">
          <div className="wrap">
            <div className="book" data-reveal>
              <div className="book__intro">
                <p className="eyebrow">By appointment</p>
                <h2>
                  Book a <em>fitting.</em>
                </h2>
                <p className="book__copy">
                  Try pieces on, get matched to your shade and leave with a plan. 45 minutes, in studio or on a
                  video call.
                </p>
                <ul className="book__meta">
                  <li>
                    <strong>Studio</strong>
                    <span>14 Oxford Street, Osu — Accra</span>
                  </li>
                  <li>
                    <strong>Hours</strong>
                    <span>Tue–Sat, 10:00–19:00</span>
                  </li>
                  <li>
                    <strong>Video call</strong>
                    <span>By request</span>
                  </li>
                </ul>
              </div>

              <div className="book__card">
                {booked ? (
                  <div className="book__done">
                    <span className="book__check" aria-hidden="true">
                      ✓
                    </span>
                    <h3>You&apos;re booked, {booked.name.trim().split(' ')[0]}.</h3>
                    <p>
                      {booked.service} · {bookedDate} at {booked.time}
                    </p>
                    <p className="book__note">We&apos;ll confirm on WhatsApp within 24 hours.</p>
                    <button
                      className="btn btn--ghost"
                      onClick={() => {
                        setBooked(null)
                        setForm(emptyBooking)
                      }}
                    >
                      Book another
                    </button>
                  </div>
                ) : (
                  <form className="form" onSubmit={submitBooking}>
                    <div className="form__row">
                      <label className="field">
                        <span>Full name</span>
                        <input
                          required
                          autoComplete="name"
                          placeholder="Ama Mensah"
                          value={form.name}
                          onChange={updateField('name')}
                        />
                      </label>
                      <label className="field">
                        <span>Phone / WhatsApp</span>
                        <input
                          required
                          type="tel"
                          autoComplete="tel"
                          placeholder="+233 24 000 0000"
                          value={form.phone}
                          onChange={updateField('phone')}
                        />
                      </label>
                    </div>

                    <label className="field">
                      <span>Service</span>
                      <select value={form.service} onChange={updateField('service')}>
                        {services.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </label>

                    <div className="form__row">
                      <label className="field">
                        <span>Date</span>
                        <input required type="date" min={today} value={form.date} onChange={updateField('date')} />
                      </label>
                      <label className="field">
                        <span>Time</span>
                        <select value={form.time} onChange={updateField('time')}>
                          {slots.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>

                    <label className="field">
                      <span>
                        Notes <em>(optional)</em>
                      </span>
                      <textarea
                        rows={2}
                        placeholder="Length, shade, occasion…"
                        value={form.note}
                        onChange={updateField('note')}
                      />
                    </label>

                    <button className="btn btn--block" type="submit">
                      Request appointment <ArrowIcon />
                    </button>
                    <p className="form__note">No payment now — every request is confirmed by WhatsApp.</p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="ftr">
        <div className="wrap">
          <div className="ftr__top">
            <div className="ftr__brand">
              <span className="logo logo--light">
                silk<span>.</span>
              </span>
              <p>Hair &amp; skin, made simple.</p>
            </div>

            <nav className="ftr__col" aria-label="Shop">
              <h3>Shop</h3>
              <button onClick={() => goShop('hair')}>Hair</button>
              <button onClick={() => goShop('skin')}>Skin</button>
              <button onClick={() => goShop('lips')}>Lips</button>
            </nav>

            <form
              className="ftr__news"
              onSubmit={(e) => {
                e.preventDefault()
                if (!email.trim()) return
                setEmail('')
                setToast("You're on the list.")
              }}
            >
              <label htmlFor="news">Stay in the loop</label>
              <div className="ftr__input">
                <input
                  id="news"
                  type="email"
                  required
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button type="submit" aria-label="Subscribe">
                  <ArrowIcon />
                </button>
              </div>
            </form>
          </div>

          <div className="ftr__bottom">
            <span>© 2026 silk.</span>
            <span>Accra, Ghana</span>
          </div>
        </div>
      </footer>

      {/* mobile tab bar */}
      <nav className="tabbar" aria-label="Quick navigation">
        <button
          className={tab === 'home' ? 'is-active' : ''}
          onClick={() => {
            setTab('home')
            scrollToId('top')
          }}
        >
          <HomeIcon />
          Home
        </button>
        <button className={tab === 'shop' ? 'is-active' : ''} onClick={() => goShop(filter)}>
          <ShopIcon />
          Shop
        </button>
        <button
          className={tab === 'saved' ? 'is-active' : ''}
          onClick={() => {
            setSavedOnly(true)
            setTab('saved')
            scrollToId('shop')
          }}
        >
          <HeartIcon filled={savedOnly} />
          Saved
        </button>
        <button
          className={tab === 'book' ? 'is-active' : ''}
          onClick={() => {
            setTab('book')
            scrollToId('book')
          }}
        >
          <CalendarIcon />
          Book
        </button>
        <button
          className={tab === 'bag' ? 'is-active' : ''}
          onClick={() => {
            setTab('bag')
            setBagOpen(true)
          }}
        >
          <BagIcon />
          Bag
        </button>
      </nav>

      {/* bag drawer */}
      <div className={`bag${bagOpen ? ' is-open' : ''}`} aria-hidden={!bagOpen}>
        <div className="scrim" onClick={() => setBagOpen(false)} />
        <aside className="bag__panel" role="dialog" aria-modal="true" aria-label="Your bag">
          <div className="bag__head">
            <h2>Your bag{count > 0 ? ` (${count})` : ''}</h2>
            <button className="icon-btn" onClick={() => setBagOpen(false)} aria-label="Close bag">
              <CloseIcon />
            </button>
          </div>

          {count === 0 ? (
            <div className="bag__empty">
              <p>Your bag is empty.</p>
              <button
                className="btn"
                onClick={() => {
                  setBagOpen(false)
                  goShop('all')
                }}
              >
                Shop new arrivals <ArrowIcon />
              </button>
            </div>
          ) : (
            <>
              <div className="bag__list">
                {bagItems.map(({ product, qty }) => (
                  <div className="bag__item" key={product.id}>
                    <img className="bag__thumb" src={product.image} alt="" />
                    <div>
                      <p className="bag__name">{product.name}</p>
                      <p className="bag__meta">{ghc(product.price)}</p>
                      <div className="qty">
                        <button onClick={() => changeQty(product.id, -1)} aria-label={`Remove one ${product.name}`}>
                          <MinusIcon />
                        </button>
                        <span>{qty}</span>
                        <button onClick={() => changeQty(product.id, 1)} aria-label={`Add one ${product.name}`}>
                          <PlusIcon />
                        </button>
                      </div>
                    </div>
                    <button className="bag__remove" onClick={() => changeQty(product.id, -qty)}>
                      Remove
                    </button>
                  </div>
                ))}
              </div>

              <div className="bag__foot">
                <div className="bag__sum">
                  <span>Subtotal</span>
                  <strong>{ghc(subtotal)}</strong>
                </div>
                <button className="btn btn--block" onClick={() => setToast('Checkout is a demo in this prototype.')}>
                  Checkout <ArrowIcon />
                </button>
                <p className="bag__note">Delivery calculated at checkout.</p>
              </div>
            </>
          )}
        </aside>
      </div>

      {/* quick view */}
      <div className={`sheet${quick ? ' is-open' : ''}`} aria-hidden={!quick}>
        <div className="scrim" onClick={() => setQuick(null)} />
        <div className="sheet__panel" role="dialog" aria-modal="true" aria-label={quick?.name ?? 'Product'}>
          {quick && (
            <>
              <button className="icon-btn sheet__close" onClick={() => setQuick(null)} aria-label="Close">
                <CloseIcon />
              </button>
              <div className="sheet__media">
                <img src={quick.image} alt={quick.name} />
              </div>
              <div className="sheet__body">
                <p className="eyebrow">{quick.category === 'hair' ? 'Hair' : quick.category === 'skin' ? 'Skin' : 'Lips'}</p>
                <h2>{quick.name}</h2>
                <p className="sheet__price">{ghc(quick.price)}</p>
                <p className="sheet__blurb">{quick.blurb}</p>
                <ul className="dots">
                  {quick.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
                <div className="sheet__actions">
                  <button
                    className="btn btn--block"
                    onClick={() => {
                      addToBag(quick)
                      setQuick(null)
                      setBagOpen(true)
                      setTab('bag')
                    }}
                  >
                    Add to bag <ArrowIcon />
                  </button>
                  <button
                    className={`icon-btn icon-btn--lg${wish.includes(quick.id) ? ' is-on' : ''}`}
                    onClick={() => toggleWish(quick.id)}
                    aria-pressed={wish.includes(quick.id)}
                    aria-label={wish.includes(quick.id) ? 'Remove from saved' : 'Save for later'}
                  >
                    <HeartIcon filled={wish.includes(quick.id)} />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      <div className={`toast${toast ? ' is-on' : ''}`} role="status" aria-live="polite">
        {toast}
      </div>
    </>
  )
}
