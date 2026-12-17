'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion } from 'motion/react'
import { ArrowDown, ArrowLeft, ArrowRight, Check, ChevronDown, Minus, Plus, ShoppingBag, Truck } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { adminApi, authApi, cartApi, getAccessToken, ordersApi, productsApi, setAccessToken, setAuthTokens, wishlistApi } from '../services'
import type { Cart, Customer, Order, Product } from '../types'
import { checkoutSchema, profileSchema } from '../utils/schemas'
import { formatDate, formatKhr, formatUsd, productImage } from '../utils/format'
import { ProductCard } from './product-card'

function PageIntro({ eyebrow, title, copy }: { eyebrow: string; title: string; copy?: string }) {
  return <div className="page-intro"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1>{copy && <p className="intro-copy">{copy}</p>}</div>
}
function Notice({ children, error = false }: { children: React.ReactNode; error?: boolean }) {
  return <p className={error ? 'notice notice-error' : 'notice'} role={error ? 'alert' : 'status'}>{children}</p>
}

function useProducts(query = '') {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  useEffect(() => {
    let active = true
    setLoading(true)
    setError('')
    productsApi.list(query).then((result) => { if (active) setProducts(result) })
      .catch((cause: unknown) => { if (active) setError(cause instanceof Error ? cause.message : 'Products could not be loaded.') })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [query])
  return { products, loading, error }
}

function ProductGrid({ products, loading, error }: { products: Product[]; loading: boolean; error: string }) {
  if (loading) return <div className="state-box" role="status">Finding your next favourite...</div>
  if (error) return <Notice error>{error}</Notice>
  if (!products.length) return <div className="state-box">No pieces found just yet. Check back soon.</div>
  return <div className="product-grid">{products.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}</div>
}

export function HomeScreen() {
  const { products, loading, error } = useProducts('featured=true&limit=4')
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow hero-label"><span className="live-dot" /> Phnom Penh / Season 01</p>
          <h1>Wear the<br /><em>unexpected.</em></h1>
          <p className="hero-description">A fresh take on everyday streetwear. Thoughtful silhouettes, easy layers, and details worth a second look.</p>
          <Link className="button button-dark" href="/shop">Explore the collection <ArrowRight size={16} /></Link>
          <span className="hero-index">01 — 06</span>
        </div>
        <motion.div className="hero-art" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7 }}>
          <img src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1400&q=90" alt="Model in contemporary streetwear" />
          <span className="hero-sticker">NEW<br />SEASON<br />2026</span>
          <span className="image-caption">The everyday, reimagined — Phnom Penh</span>
        </motion.div>
        <a className="scroll-cue" href="#featured"><ArrowDown size={15} /> Scroll to discover</a>
      </section>
      <div className="ticker" aria-label="Offset Club collection"><div>Everyday, with a little edge <span>✳</span> Phnom Penh made <span>✳</span> Uncomplicated layers <span>✳</span> Everyday, with a little edge <span>✳</span> Phnom Penh made <span>✳</span></div></div>
      <section className="section wrap" id="featured">
        <div className="section-heading"><div><p className="eyebrow">Good things, just in</p><h2>New favourites</h2></div><Link className="text-link" href="/shop">Shop all pieces <ArrowRight size={16} /></Link></div>
        <ProductGrid products={products} loading={loading} error={error} />
      </section>
      <section className="story-band" id="story"><div className="story-image"><img src="https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1200&q=85" alt="A carefully styled clothing collection" /></div><div className="story-copy"><p className="eyebrow">A little different, every day</p><h2>Clothes for<br />the in-between.</h2><p>For early coffee, long rides, and plans you didn't see coming. Offset Club brings considered Korean-inspired style to the rhythm of Cambodian life.</p><Link className="text-link" href="/shop">Find your fit <ArrowRight size={16} /></Link></div></section>
      <section className="newsletter wrap"><p className="eyebrow">The Offset note</p><h2>Good style.<br /><em>Occasional emails.</em></h2><p>New drops, little ideas, and first dibs. No noise.</p><a className="button button-outline" href="mailto:hello@offsetclub.com?subject=Join%20the%20Offset%20note">Say hello to join <ArrowRight size={16} /></a></section>
    </>
  )
}

export function ShopScreen({ initialSort = 'new' }: { initialSort?: 'new' | 'price_asc' | 'price_desc' }) {
  const [category, setCategory] = useState('')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState(initialSort)
  const query = [category && `category=${encodeURIComponent(category)}`, search.trim() && `q=${encodeURIComponent(search.trim())}`, `sort=${sort}`].filter(Boolean).join('&')
  const { products, loading, error } = useProducts(query)
  return <main className="wrap content-page"><PageIntro eyebrow="The collection / 2026" title="Shop all" copy="Easy pieces, considered details. Find the fit that feels like you." />
    <div className="shop-tools"><span>{loading ? 'Loading pieces' : `${products.length} pieces`}</span><input className="shop-search" aria-label="Search pieces" placeholder="Search pieces" value={search} onChange={(event) => setSearch(event.target.value)} /><label className="select-wrap"><span className="sr-only">Filter by category</span><select value={category} onChange={(event) => setCategory(event.target.value)}><option value="">All categories</option><option value="tees">Tees</option><option value="hoodies">Hoodies</option><option value="shirts">Shirts</option><option value="pants">Pants</option><option value="jackets">Jackets</option><option value="accessories">Accessories</option></select><ChevronDown size={15} /></label><label className="select-wrap"><span className="sr-only">Sort products</span><select value={sort} onChange={(event) => setSort(event.target.value as 'new' | 'price_asc' | 'price_desc')}><option value="new">Newest</option><option value="price_asc">Price: low to high</option><option value="price_desc">Price: high to low</option></select><ChevronDown size={15} /></label></div>
    <ProductGrid products={products} loading={loading} error={error} />
  </main>
}

export function ProductScreen({ id }: { id: string }) {
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [variant, setVariant] = useState('')
  const [size, setSize] = useState('')
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const router = useRouter()
  useEffect(() => {
    productsApi.get(id).then((result) => {
      setProduct(result)
      setSize(result.variants[0]?.size ?? '')
      setVariant(result.variants[0]?.id ?? '')
    }).catch((cause: unknown) => setError(cause instanceof Error ? cause.message : 'Product could not be loaded.')).finally(() => setLoading(false))
  }, [id])
  const selected = product?.variants.find((item) => item.id === variant)
  const sizes = [...new Set(product?.variants.map((item) => item.size) ?? [])]
  const colors = [...new Set(product?.variants.filter((item) => !size || item.size === size).map((item) => item.color) ?? [])]
  if (loading) return <main className="wrap content-page"><div className="state-box">Loading this piece...</div></main>
  if (error || !product) return <main className="wrap content-page"><Notice error>{error || 'That piece could not be found.'}</Notice><Link className="text-link" href="/shop">Back to the collection <ArrowLeft size={16} /></Link></main>

  async function addToBag() {
    if (!selected) { setMessage('Choose a size and colour first.'); return }
    if (!getAccessToken()) { router.push('/login?next=/cart'); return }
    setSubmitting(true)
    setMessage('')
    try { await cartApi.add(selected.id, 1); setMessage('Added to your bag.'); }
    catch (cause) { setMessage(cause instanceof Error ? cause.message : 'Could not add this piece.'); }
    finally { setSubmitting(false) }
  }

  return <main className="wrap content-page detail-page">
    <Link className="back-link" href="/shop"><ArrowLeft size={15} /> Back to shop</Link>
    <div className="detail-layout"><div className="detail-gallery"><img className="detail-main-image" src={productImage(product)} alt={product.images?.[0]?.alt_text ?? product.name} /><div className="detail-thumbnails">{product.images.slice(1).map((image) => <img src={image.url} key={image.id} alt={image.alt_text ?? product.name} />)}</div></div>
      <div className="detail-info"><p className="eyebrow">{product.categories?.name ?? 'Offset Club / Essentials'}</p><h1>{product.name}</h1><p className="detail-price">{formatUsd(product.price_usd)} <span>{formatKhr(product.price_usd)}</span></p><p className="detail-description">{product.description}</p>
        <div className="option-block"><div className="option-heading"><span>Size</span><a href="#size-guide">Size guide</a></div><div className="size-options">{sizes.map((item) => <button key={item} className={size === item ? 'size-option selected' : 'size-option'} onClick={() => { setSize(item); const next = product.variants.find((v) => v.size === item); if (next) setVariant(next.id) }}>{item}</button>)}</div></div>
        <div className="option-block"><div className="option-heading"><span>Colour</span><span>{selected?.color ?? colors[0] ?? 'Select a size'}</span></div><div className="color-options">{colors.map((color) => { const match = product.variants.find((v) => v.color === color && (!size || v.size === size)); return <button aria-label={`Choose ${color}`} title={color} key={color} className={`color-dot ${selected?.color === color ? 'selected' : ''}`} style={{ backgroundColor: match?.color.toLowerCase() === 'white' ? '#eee' : match?.color.toLowerCase() }} onClick={() => match && setVariant(match.id)} /> })}</div></div>
        <button className="button button-dark add-button" disabled={submitting || !product.variants.length} onClick={addToBag}><ShoppingBag size={16} />{submitting ? 'Adding...' : 'Add to bag'}<span>{formatUsd(selected?.price_usd ?? product.price_usd)}</span></button>
        {message && <Notice error={!message.startsWith('Added')}>{message}</Notice>}
        <div className="detail-perks"><p><Truck size={16} /> Phnom Penh delivery available</p><p><Check size={16} /> Cash on delivery available</p></div>
        <details className="detail-accordion"><summary>Details & care <Plus size={15} /></summary><p>{product.description} Designed for easy everyday wear. Follow the care label to keep your piece looking its best.</p></details>
        <details className="detail-accordion" id="size-guide"><summary>Size guide <Plus size={15} /></summary><p>Our pieces are designed with a relaxed fit. Choose your usual size for an easy silhouette, or size down for a closer fit. Need help? Contact us and we’ll help you choose.</p></details>
      </div>
    </div>
  </main>
}

export function CartScreen() {
  const [cart, setCart] = useState<Cart | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  async function refresh() {
    if (!getAccessToken()) { setLoading(false); return }
    setLoading(true)
    setError('')
    try { setCart(await cartApi.get()); setError('') } catch (cause) { setError(cause instanceof Error ? cause.message : 'Your bag could not be loaded.') } finally { setLoading(false) }
  }
  useEffect(() => { void refresh() }, [])
  const total = useMemo(() => cart?.items.reduce((sum, item) => sum + (item.product_variants.price_usd ?? item.product_variants.products.price_usd) * item.quantity, 0) ?? 0, [cart])
  async function update(itemId: string, quantity: number) {
    try { setCart(await cartApi.update(itemId, quantity)); setError('') } catch (cause) { setError(cause instanceof Error ? cause.message : 'The bag could not be updated.') }
  }
  async function remove(itemId: string) {
    try { setCart(await cartApi.remove(itemId)); setError('') } catch (cause) { setError(cause instanceof Error ? cause.message : 'The piece could not be removed.') }
  }
  if (loading) return <main className="wrap content-page"><div className="state-box">Opening your bag...</div></main>
  if (!getAccessToken()) return <main className="wrap content-page"><PageIntro eyebrow="Your selection" title="Your bag" /><div className="empty-state"><ShoppingBag size={28} /><h2>Your bag is waiting.</h2><p>Sign in to see your saved pieces and continue shopping.</p><Link className="button button-dark" href="/login?next=/cart">Sign in to continue</Link></div></main>
  return <main className="wrap content-page"><PageIntro eyebrow="Your selection" title="Your bag" />
    {error && <Notice error>{error}</Notice>}
    {error && !cart ? <div className="empty-state"><p>Your bag could not be loaded.</p><button className="button button-outline" onClick={() => void refresh()}>Try again</button></div> : !cart?.items.length ? <div className="empty-state"><ShoppingBag size={28} /><h2>Your bag is taking a breather.</h2><p>Go find something that feels like you.</p><Link className="button button-dark" href="/shop">Discover the collection <ArrowRight size={16} /></Link></div> :
      <div className="cart-layout"><div className="cart-items">{cart.items.map((item) => { const product = item.product_variants.products; const price = item.product_variants.price_usd ?? product.price_usd; return <article className="cart-item" key={item.id}><img src={productImage(product)} alt={product.name} /><div className="cart-item-info"><Link href={`/products/${product.id}`}>{product.name}</Link><p>{item.product_variants.color} / {item.product_variants.size}</p><div className="quantity-control"><button aria-label="Decrease quantity" disabled={item.quantity <= 1} onClick={() => void update(item.id, item.quantity - 1)}><Minus size={13} /></button><span>{item.quantity}</span><button aria-label="Increase quantity" onClick={() => void update(item.id, item.quantity + 1)}><Plus size={13} /></button></div></div><div className="cart-item-price">{formatUsd(price * item.quantity)}<span>{formatKhr(price * item.quantity)}</span><button onClick={() => void remove(item.id)}>Remove</button></div></article> })}</div>
        <aside className="order-summary"><p className="eyebrow">A little total</p><h2>Order summary</h2><div className="summary-row"><span>Subtotal</span><span>{formatUsd(total)}</span></div><div className="summary-row"><span>Delivery</span><span>Calculated at checkout</span></div><div className="summary-row summary-total"><span>Total</span><span>{formatUsd(total)}<small>{formatKhr(total)}</small></span></div><Link className="button button-dark full-button" href="/checkout">Continue to checkout <ArrowRight size={16} /></Link><p className="summary-note">Secure checkout · Cash on delivery available</p></aside></div>}
  </main>
}

export function CheckoutScreen() {
  const router = useRouter()
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [cart, setCart] = useState<Cart | null>(null)
  const [cartLoading, setCartLoading] = useState(true)
  const [cartError, setCartError] = useState('')
  async function loadCart() {
    if (!getAccessToken()) { setCartLoading(false); return }
    setCartLoading(true); setCartError('')
    try { setCart(await cartApi.get()) }
    catch (cause) { setCartError(cause instanceof Error ? cause.message : 'Your bag could not be loaded.') }
    finally { setCartLoading(false) }
  }
  useEffect(() => { void loadCart() }, [])
  const subtotal = useMemo(() => cart?.items.reduce((sum, item) => sum + (item.product_variants.price_usd ?? item.product_variants.products.price_usd) * item.quantity, 0) ?? 0, [cart])
  const form = useForm({ resolver: zodResolver(checkoutSchema), defaultValues: { full_name: '', phone: '', address_line: '', city: 'Phnom Penh', payment_method: 'cod' as const, coupon_code: '' } })
  async function submit(values: { full_name: string; phone: string; address_line: string; city: string; payment_method: 'cod' | 'aba_payway' | 'khqr'; coupon_code?: string }) {
    setLoading(true); setError('')
    try {
      const { payment_method, coupon_code, ...address } = values
      const order = await ordersApi.create({ address, payment_method, coupon_code: coupon_code || undefined })
      router.push(`/orders/${order.id}`)
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'Checkout could not be completed.') }
    finally { setLoading(false) }
  }
  if (!getAccessToken()) return <main className="wrap content-page"><PageIntro eyebrow="Almost yours" title="Checkout" /><div className="empty-state"><p>Please sign in to confirm your delivery details.</p><Link className="button button-dark" href="/login?next=/checkout">Sign in</Link></div></main>
  if (cartLoading) return <main className="wrap content-page"><PageIntro eyebrow="Almost yours" title="Checkout" /><div className="state-box" role="status">Getting your order ready...</div></main>
  if (cartError) return <main className="wrap content-page"><PageIntro eyebrow="Almost yours" title="Checkout" /><Notice error>{cartError}</Notice><div className="empty-state"><button className="button button-outline" onClick={() => void loadCart()}>Try again</button></div></main>
  if (!cart?.items.length) return <main className="wrap content-page"><PageIntro eyebrow="Almost yours" title="Checkout" /><div className="empty-state"><p>Your bag is empty. Find something you love first.</p><Link className="button button-dark" href="/shop">Browse the collection <ArrowRight size={16} /></Link></div></main>
  return <main className="wrap content-page"><PageIntro eyebrow="Almost yours" title="Checkout" /><form className="checkout-layout" onSubmit={form.handleSubmit(submit)} noValidate><section className="checkout-form">
    <div className="form-section"><div className="form-section-heading"><span>01</span><h2>Delivery details</h2></div><label>Full name<input {...form.register('full_name')} placeholder="Your name" autoComplete="name" />{form.formState.errors.full_name && <small className="field-error">{form.formState.errors.full_name.message}</small>}</label><label>Phone number<input {...form.register('phone')} placeholder="+85512345678" autoComplete="tel" />{form.formState.errors.phone && <small className="field-error">{form.formState.errors.phone.message}</small>}</label><label>Street address<input {...form.register('address_line')} placeholder="House, street, sangkat..." autoComplete="street-address" />{form.formState.errors.address_line && <small className="field-error">{form.formState.errors.address_line.message}</small>}</label><label>City / province<input {...form.register('city')} placeholder="Phnom Penh" autoComplete="address-level2" />{form.formState.errors.city && <small className="field-error">{form.formState.errors.city.message}</small>}</label></div>
    <div className="form-section"><div className="form-section-heading"><span>02</span><h2>A little something extra?</h2></div><label>Discount code<input {...form.register('coupon_code')} placeholder="Enter a code" autoComplete="off" /></label><small className="coupon-note">Eligible codes are applied securely when your order is placed.</small></div>
    <div className="form-section"><div className="form-section-heading"><span>03</span><h2>How would you like to pay?</h2></div><label className="payment-choice"><input type="radio" value="cod" {...form.register('payment_method')} /><span><b>Cash on delivery</b><small>Pay when your order arrives</small></span><Check size={16} /></label><label className="payment-choice payment-disabled"><input type="radio" value="aba_payway" disabled /><span><b>ABA PayWay</b><small>Online payment setup pending merchant credentials</small></span><span className="coming-soon">COMING SOON</span></label><label className="payment-choice payment-disabled"><input type="radio" value="khqr" disabled /><span><b>KHQR</b><small>Online payment setup pending merchant credentials</small></span><span className="coming-soon">COMING SOON</span></label></div>
    {error && <Notice error>{error}</Notice>}<button className="button button-dark full-button" type="submit" disabled={loading || cartLoading}>{loading ? 'Placing order...' : 'Place cash-on-delivery order'} <ArrowRight size={16} /></button></section>
    <aside className="checkout-note"><Truck size={20} /><h3>Order summary</h3><div className="checkout-summary-list">{cart.items.map((item) => { const product = item.product_variants.products; const price = item.product_variants.price_usd ?? product.price_usd; return <div key={item.id}><span>{product.name} · {item.product_variants.size} / {item.product_variants.color} × {item.quantity}</span><strong>{formatUsd(price * item.quantity)}</strong></div> })}</div><div className="summary-row"><span>Subtotal</span><span>{formatUsd(subtotal)}</span></div><div className="summary-row"><span>Delivery</span><span>Confirmed by phone</span></div><div className="summary-row summary-total"><span>Total before delivery</span><span>{formatUsd(subtotal)}<small>{formatKhr(subtotal)}</small></span></div><p>We’ll confirm Cambodian delivery details before dispatch.</p><Link className="text-link" href="/cart">Return to bag <ArrowLeft size={15} /></Link></aside>
  </form></main>
}

type AuthValues = { email: string; password?: string; full_name?: string; phone?: string }
export function AuthScreen({ mode }: { mode: 'login' | 'register' | 'forgot' }) {
  const router = useRouter()
  const [error, setError] = useState('')
  const [done, setDone] = useState('')
  const [loading, setLoading] = useState(false)
  const isRegister = mode === 'register'
  const isForgot = mode === 'forgot'
  const formSchema = z.object({
    email: z.string().email('Enter a valid email address'),
    password: z.string().optional(),
    full_name: z.string().optional(),
    phone: z.string().optional(),
  }).superRefine((values, context) => {
    if (!isForgot && (!values.password || values.password.length < 8)) context.addIssue({ code: 'custom', path: ['password'], message: 'Password must be at least 8 characters' })
    if (isRegister && (!values.full_name || values.full_name.trim().length < 2)) context.addIssue({ code: 'custom', path: ['full_name'], message: 'Enter your name' })
  })
  const form = useForm<AuthValues>({ resolver: zodResolver(formSchema), defaultValues: { email: '', password: '', full_name: '', phone: '' } })
  async function submit(values: AuthValues) {
    setLoading(true); setError(''); setDone('')
    try {
      if (isForgot) {
        await authApi.forgotPassword(values.email)
        setDone('If an account exists for that email, a password reset link is on its way.')
        return
      }
      const result = isRegister
        ? await authApi.register({ email: values.email, password: values.password ?? '', full_name: values.full_name ?? '', phone: values.phone })
        : await authApi.login({ email: values.email, password: values.password ?? '' })
      if (result.access_token) setAuthTokens(result.access_token, result.refresh_token)
      else { setDone('Check your email to confirm your account, then sign in.'); return }
      router.push(new URLSearchParams(window.location.search).get('next') || '/account')
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'We could not complete that request.') }
    finally { setLoading(false) }
  }
  return <main className="auth-page"><div className="auth-image"><img src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1400&q=90" alt="Offset Club streetwear campaign" /><div><p className="eyebrow">Offset Club / Phnom Penh</p><p className="auth-image-quote">Find your<br /><em>everyday.</em></p></div></div><div className="auth-panel"><Link className="wordmark auth-wordmark" href="/">OFFSET<span>CLUB</span></Link><p className="eyebrow">{isRegister ? 'Good to have you' : isForgot ? 'A quick reset' : 'Welcome back'}</p><h1>{isRegister ? 'Make it yours.' : isForgot ? 'Forgot your password?' : 'Come on in.'}</h1><p>{isRegister ? 'Create an account to keep your favourites close.' : isForgot ? 'Enter your email and we’ll send a reset link.' : 'Sign in to pick up where you left off.'}</p>
    <form className="auth-form" onSubmit={form.handleSubmit(submit)} noValidate>{isRegister && <label>Your name<input {...form.register('full_name')} autoComplete="name" placeholder="How should we call you?" />{form.formState.errors.full_name && <small className="field-error">{form.formState.errors.full_name.message}</small>}</label>}<label>Email address<input {...form.register('email')} autoComplete="email" placeholder="you@example.com" />{form.formState.errors.email && <small className="field-error">{form.formState.errors.email.message}</small>}</label>{!isForgot && <label>Password<input {...form.register('password')} type="password" autoComplete={isRegister ? 'new-password' : 'current-password'} placeholder="At least 8 characters" />{form.formState.errors.password && <small className="field-error">{form.formState.errors.password.message}</small>}</label>}
      {error && <Notice error>{error}</Notice>}{done && <Notice>{done}</Notice>}<button className="button button-dark full-button" disabled={loading}>{loading ? 'One moment...' : isRegister ? 'Create account' : isForgot ? 'Send reset link' : 'Sign in'} <ArrowRight size={16} /></button>
    </form>{!isRegister && !isForgot && <Link className="auth-forgot" href="/forgot-password">Forgot password?</Link>}<p className="auth-switch">{isRegister ? 'Already a member?' : 'New around here?'} <Link href={isRegister ? '/login' : '/register'}>{isRegister ? 'Sign in' : 'Create an account'}</Link></p></div></main>
}

export function AccountScreen() {
  const router = useRouter()
  const [user, setUser] = useState<Customer | null>(null)
  const [orders, setOrders] = useState<Order[]>([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [profileMessage, setProfileMessage] = useState('')
  const profileForm = useForm({ resolver: zodResolver(profileSchema), defaultValues: { full_name: '', phone: '' } })
  useEffect(() => {
    if (!getAccessToken()) { router.replace('/login'); return }
    Promise.all([authApi.me(), ordersApi.list()]).then(([profile, orderList]) => { setUser(profile); setOrders(orderList) })
      .catch((cause: unknown) => setError(cause instanceof Error ? cause.message : 'Account details could not be loaded.'))
      .finally(() => setLoading(false))
  }, [router])
  useEffect(() => {
    if (user) profileForm.reset({ full_name: user.full_name ?? '', phone: user.phone ?? '' })
  }, [user, profileForm])
  async function saveProfile(values: { full_name: string; phone?: string }) {
    setError(''); setProfileMessage('')
    try {
      const updated = await authApi.updateProfile(values)
      setUser(updated)
      setProfileMessage('Your details have been saved.')
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'Your details could not be saved.') }
  }
  async function signOut() {
    try {
      await authApi.logout()
      setAccessToken(null)
      router.push('/')
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not sign out.')
    }
  }
  return <main className="wrap content-page"><PageIntro eyebrow="Your corner" title="My account" copy="A little place for your details, recent orders, and the good stuff." />{error && <Notice error>{error}</Notice>}{loading && <div className="state-box" role="status">Opening your account...</div>}{user && <div className="account-layout"><aside className="account-sidebar"><div className="account-avatar">{user.full_name?.slice(0, 1).toUpperCase() ?? 'O'}</div><h2>{user.full_name}</h2><p>{user.email}</p><Link href="/account/orders">Order history <ArrowRight size={14} /></Link><Link href="/account/wishlist">Wishlist <ArrowRight size={14} /></Link>{user.role === 'admin' && <Link href="/admin">Store dashboard <ArrowRight size={14} /></Link>}<button className="text-link" onClick={() => void signOut()}>Sign out <ArrowRight size={14} /></button></aside><section className="account-content"><div className="profile-edit"><p className="eyebrow">The details</p><h2>Your profile</h2><form onSubmit={profileForm.handleSubmit(saveProfile)}><label>Full name<input {...profileForm.register('full_name')} autoComplete="name" />{profileForm.formState.errors.full_name && <small className="field-error">{profileForm.formState.errors.full_name.message}</small>}</label><label>Email address<input value={user.email} readOnly /></label><label>Phone number<input {...profileForm.register('phone')} autoComplete="tel" placeholder="012345678" />{profileForm.formState.errors.phone && <small className="field-error">{profileForm.formState.errors.phone.message}</small>}</label><button className="button button-outline" type="submit">Save details</button>{profileMessage && <Notice>{profileMessage}</Notice>}</form></div><div className="section-heading account-order-heading"><div><p className="eyebrow">Your recent orders</p><h2>Order history</h2></div><Link className="text-link" href="/account/orders">See all <ArrowRight size={15} /></Link></div>{orders.length ? <OrderList orders={orders.slice(0, 3)} /> : !loading && !error ? <div className="state-box">No orders just yet. That can change.</div> : null}</section></div>}</main>
}

function OrderList({ orders }: { orders: Order[] }) {
  return <div className="order-list">{orders.map((order) => <Link className="order-row" key={order.id} href={`/orders/${order.id}`}><div><span className="eyebrow">Order {order.order_number}</span><p>{formatDate(order.created_at)} · {order.order_items?.length ?? 0} pieces</p></div><span className="order-status">{order.status.replaceAll('_', ' ')}</span><strong>{formatUsd(order.total_usd)}</strong><ArrowRight size={16} /></Link>)}</div>
}

export function OrdersScreen() {
  const router = useRouter()
  const [orders, setOrders] = useState<Order[]>([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    if (!getAccessToken()) { router.replace('/login'); return }
    ordersApi.list().then(setOrders).catch((cause: unknown) => setError(cause instanceof Error ? cause.message : 'Your orders could not be loaded.')).finally(() => setLoading(false))
  }, [router])
  return <main className="wrap content-page"><PageIntro eyebrow="The paper trail" title="Order history" />{error && <Notice error>{error}</Notice>}{loading ? <div className="state-box" role="status">Looking up your orders...</div> : orders.length ? <OrderList orders={orders} /> : <div className="empty-state"><p>No orders found just yet.</p><Link className="button button-dark" href="/shop">Shop the collection</Link></div>}</main>
}

export function OrderTrackingScreen({ id }: { id: string }) {
  const router = useRouter()
  const [order, setOrder] = useState<Order | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    if (!getAccessToken()) { router.replace(`/login?next=/orders/${id}`); return }
    ordersApi.get(id).then(setOrder).catch((cause: unknown) => setError(cause instanceof Error ? cause.message : 'Order details could not be loaded.')).finally(() => setLoading(false))
  }, [id, router])
  const stages = ['pending', 'confirmed', 'processing', 'shipped', 'delivered']
  const current = stages.indexOf(order?.status ?? '')
  return <main className="wrap content-page"><Link className="back-link" href="/account/orders"><ArrowLeft size={15} /> Order history</Link><PageIntro eyebrow="The journey" title="Track your order" />{error && <Notice error>{error}</Notice>}{loading && <div className="state-box" role="status">Finding your order...</div>}{order && <section className="tracking-card"><div className="tracking-header"><div><p className="eyebrow">Order {order.order_number}</p><h2>{order.status.replaceAll('_', ' ')}</h2><p>Placed on {formatDate(order.created_at)}</p></div><div className="tracking-amount">{formatUsd(order.total_usd)}<span>{formatKhr(order.total_usd)}</span></div></div><div className="tracking-progress">{stages.map((stage, index) => <div key={stage} className={`tracking-stage ${index <= current ? 'complete' : ''}`}><span className="stage-dot">{index < current ? <Check size={13} /> : index + 1}</span><span>{stage}</span></div>)}</div><div className="tracking-address"><p className="eyebrow">Delivering to</p><p>{order.shipping_address?.full_name}<br />{order.shipping_address?.address_line}<br />{order.shipping_address?.city} · {order.shipping_address?.phone}</p>{order.tracking_number && <p className="tracking-carrier">{order.shipping_carrier}: {order.tracking_number}</p>}</div><h3 className="tracking-items-title">In this order</h3>{order.order_items?.map((item) => <div className="tracking-item" key={item.id}><span>{item.product_name} × {item.quantity}</span><span>{formatUsd(item.unit_price_usd * item.quantity)}</span></div>)}</section>}</main>
}

function availableOrderStatuses(status: string) {
  const transitions: Record<string, string[]> = {
    pending: ['pending', 'confirmed', 'cancelled'],
    confirmed: ['confirmed', 'processing', 'cancelled'],
    processing: ['processing', 'cancelled'],
    shipped: ['shipped', 'delivered'],
    delivered: ['delivered'],
    cancelled: ['cancelled'],
  }
  return transitions[status] ?? [status]
}

export function AdminScreen() {
  const router = useRouter()
  const [stats, setStats] = useState<Record<string, number> | null>(null)
  const [orders, setOrders] = useState<Order[]>([])
  const [error, setError] = useState('')
  const [busy, setBusy] = useState('')
  const [loading, setLoading] = useState(true)
  const [shipping, setShipping] = useState<Record<string, { shipping_carrier: string; tracking_number: string }>>({})
  useEffect(() => {
    if (!getAccessToken()) { router.replace('/login'); return }
    Promise.all([adminApi.dashboard(), adminApi.orders()]).then(([dashboard, orderList]) => { setStats(dashboard); setOrders(orderList) })
      .catch((cause: unknown) => setError(cause instanceof Error ? cause.message : 'Admin data could not be loaded.'))
      .finally(() => setLoading(false))
  }, [router])
  async function updateStatus(order: Order, status: string) {
    setBusy(order.id); setError('')
    try {
      await adminApi.updateOrderStatus(order.id, status)
      setOrders((current) => current.map((item) => item.id === order.id ? { ...item, status } : item))
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'Could not update order.') }
    finally { setBusy('') }
  }
  async function saveShipping(order: Order) {
    const values = shipping[order.id]
    if (!values?.shipping_carrier || !values.tracking_number) { setError('Enter both the carrier and tracking number.'); return }
    setBusy(order.id); setError('')
    try {
      await adminApi.updateShipping(order.id, values)
      setOrders((current) => current.map((item) => item.id === order.id ? { ...item, ...values, status: 'shipped' } : item))
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'Shipping details could not be saved.') }
    finally { setBusy('') }
  }
  return <main className="wrap content-page"><PageIntro eyebrow="Behind the counter" title="Store dashboard" copy="A quiet overview of what’s moving." />{error && <Notice error>{error}</Notice>}{loading && <div className="state-box" role="status">Opening the dashboard...</div>}{stats && <div className="admin-stats">{Object.entries(stats).map(([key, value]) => <div className="stat-card" key={key}><span className="eyebrow">{key.replaceAll('_', ' ')}</span><strong>{key.includes('revenue') ? formatUsd(value) : value.toLocaleString()}</strong></div>)}</div>}{!loading && <section className="admin-orders"><div className="section-heading"><div><p className="eyebrow">The latest</p><h2>Orders</h2></div><Link className="text-link" href="/admin/inventory">Inventory <ArrowRight size={15} /></Link></div>{orders.map((order) => <div className="admin-order-row" key={order.id}><div><b>{order.order_number}</b><span>{formatDate(order.created_at)}</span></div><strong>{formatUsd(order.total_usd)}</strong><select value={order.status} disabled={busy === order.id} onChange={(event) => void updateStatus(order, event.target.value)} aria-label={`Update status for ${order.order_number}`}>{availableOrderStatuses(order.status).map((status) => <option key={status} value={status}>{status}</option>)}</select><div className="shipping-editor"><input aria-label={`Carrier for ${order.order_number}`} placeholder="Carrier" value={shipping[order.id]?.shipping_carrier ?? order.shipping_carrier ?? ''} onChange={(event) => setShipping((current) => ({ ...current, [order.id]: { ...current[order.id], shipping_carrier: event.target.value, tracking_number: current[order.id]?.tracking_number ?? order.tracking_number ?? '' } }))} /><input aria-label={`Tracking number for ${order.order_number}`} placeholder="Tracking number" value={shipping[order.id]?.tracking_number ?? order.tracking_number ?? ''} onChange={(event) => setShipping((current) => ({ ...current, [order.id]: { ...current[order.id], shipping_carrier: current[order.id]?.shipping_carrier ?? order.shipping_carrier ?? '', tracking_number: event.target.value } }))} /><button className="text-link" disabled={busy === order.id || !['processing', 'shipped'].includes(order.status)} onClick={() => void saveShipping(order)}>Save shipping</button></div></div>)}</section>}</main>
}

export function InventoryScreen() {
  const router = useRouter()
  const [rows, setRows] = useState<Awaited<ReturnType<typeof adminApi.inventory>>>([])
  const [stock, setStock] = useState<Record<string, string>>({})
  const [error, setError] = useState('')
  const [saving, setSaving] = useState('')
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    if (!getAccessToken()) { router.replace('/login'); return }
    adminApi.inventory().then(setRows).catch((cause: unknown) => setError(cause instanceof Error ? cause.message : 'Inventory could not be loaded.')).finally(() => setLoading(false))
  }, [router])
  async function saveStock(id: string, current: number) {
    const quantity = Number(stock[id] ?? current)
    if (!Number.isInteger(quantity) || quantity < 0) { setError('Stock must be a whole number of zero or more.'); return }
    setSaving(id); setError('')
    try {
      await adminApi.updateInventory(id, quantity)
      setRows((currentRows) => currentRows.map((row) => row.id === id ? { ...row, stock_quantity: quantity } : row))
      setStock((currentValues) => { const next = { ...currentValues }; delete next[id]; return next })
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'Inventory could not be updated.') }
    finally { setSaving('') }
  }
  return <main className="wrap content-page"><PageIntro eyebrow="Behind the counter" title="Inventory" copy="Variant-level stock at a glance." /><Link className="back-link" href="/admin"><ArrowLeft size={15} /> Store dashboard</Link>{error && <Notice error>{error}</Notice>}{loading ? <div className="state-box" role="status">Loading variant inventory...</div> : <div className="inventory-table"><div className="inventory-head"><span>Piece / SKU</span><span>Size / colour</span><span>Available</span></div>{rows.map((row) => <div className="inventory-row" key={row.id}><div><b>{row.products.name}</b><span>{row.sku}</span></div><span>{row.size} / {row.color}</span><div className="stock-editor"><input aria-label={`Stock for ${row.products.name} ${row.size} ${row.color}`} type="number" min="0" step="1" value={stock[row.id] ?? row.stock_quantity} onChange={(event) => setStock((current) => ({ ...current, [row.id]: event.target.value }))} /><button className="text-link" disabled={saving === row.id} onClick={() => void saveStock(row.id, row.stock_quantity)}>{saving === row.id ? 'Saving...' : 'Save'}</button></div></div>)}</div>}</main>
}

export function WishlistScreen() {
  const router = useRouter()
  const [items, setItems] = useState<Array<{ id: string; products: Product }>>([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    if (!getAccessToken()) { router.replace('/login'); return }
    wishlistApi.list().then(setItems).catch((cause: unknown) => setError(cause instanceof Error ? cause.message : 'Your wishlist could not be loaded.')).finally(() => setLoading(false))
  }, [router])
  async function remove(id: string) {
    try { await wishlistApi.remove(id); setItems((current) => current.filter((item) => item.id !== id)) }
    catch (cause) { setError(cause instanceof Error ? cause.message : 'This piece could not be removed.') }
  }
  return <main className="wrap content-page"><PageIntro eyebrow="Kept close" title="Your wishlist" />{error && <Notice error>{error}</Notice>}{loading ? <div className="state-box" role="status">Finding your saved pieces...</div> : items.length ? <div className="product-grid">{items.map((item) => <div key={item.id}><ProductCard product={item.products} /><button className="text-link wishlist-remove" onClick={() => void remove(item.id)}>Remove from wishlist</button></div>)}</div> : <div className="empty-state"><p>Save the pieces you love and they’ll find their way here.</p><Link className="button button-dark" href="/shop">Browse the collection</Link></div>}</main>
}

export function ResetPasswordScreen() {
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const form = useForm<{ password: string; confirm: string }>({ defaultValues: { password: '', confirm: '' } })
  async function submit(values: { password: string; confirm: string }) {
    if (values.password.length < 8) { setError('Use at least 8 characters for your password.'); return }
    if (values.password !== values.confirm) { setError('Those passwords do not match.'); return }
    const tokenHash = new URLSearchParams(window.location.search).get('token_hash')
    if (!tokenHash) { setError('This reset link is incomplete or expired. Request a new one.'); return }
    setLoading(true); setError('')
    try { await authApi.resetPassword(tokenHash, values.password); setDone(true) }
    catch (cause) { setError(cause instanceof Error ? cause.message : 'The password could not be updated.') }
    finally { setLoading(false) }
  }
  return <main className="auth-page"><div className="auth-image"><img src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1400&q=90" alt="Offset Club streetwear campaign" /></div><div className="auth-panel"><Link className="wordmark auth-wordmark" href="/">OFFSET<span>CLUB</span></Link><p className="eyebrow">A quick reset</p><h1>New password.</h1><p>Choose a new password for your Offset Club account.</p>{done ? <Notice>Your password is updated. <Link href="/login">Sign in</Link></Notice> : <form className="auth-form" onSubmit={form.handleSubmit(submit)}><label>New password<input type="password" autoComplete="new-password" {...form.register('password')} /></label><label>Confirm password<input type="password" autoComplete="new-password" {...form.register('confirm')} /></label>{error && <Notice error>{error}</Notice>}<button className="button button-dark full-button" disabled={loading}>{loading ? 'Updating...' : 'Update password'} <ArrowRight size={16} /></button></form>}</div></main>
}
