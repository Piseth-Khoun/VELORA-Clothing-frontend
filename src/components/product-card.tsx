'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowUpRight, Heart } from 'lucide-react'
import { useState } from 'react'
import { getAccessToken, wishlistApi } from '../services'
import type { Product } from '../types'
import { formatKhr, formatUsd, productImage } from '../utils/format'

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const [saved, setSaved] = useState(false)
  const [saving, setSaving] = useState(false)
  const [feedback, setFeedback] = useState('')
  const router = useRouter()
  async function toggleWishlist() {
    if (!getAccessToken()) { router.push('/login?next=/account/wishlist'); return }
    if (saved) { router.push('/account/wishlist'); return }
    setSaving(true)
    try { await wishlistApi.add(product.id); setSaved(true); setFeedback('Saved to your wishlist.') }
    catch (cause) { setFeedback(cause instanceof Error ? cause.message : 'This piece could not be saved.') }
    finally { setSaving(false) }
  }
  return (
    <article className="product-card" style={{ animationDelay: `${index * 55}ms` }}>
      <Link href={`/products/${product.id}`} className="product-image-link" aria-label={`View ${product.name}`}>
        <img className="product-image" src={productImage(product)} alt={product.images?.[0]?.alt_text ?? product.name} />
        {product.is_featured && <span className="product-badge">Bestseller</span>}
        <span className="quick-view"><span>View piece</span><ArrowUpRight size={17} /></span>
      </Link>
      <div className="product-meta">
        <div><h3><Link href={`/products/${product.id}`}>{product.name}</Link></h3><p>{product.categories?.name ?? 'Offset Club essentials'}</p></div>
        <button className={`wishlist-button ${saved ? 'saved' : ''}`} aria-label={`${saved ? 'Saved' : 'Add'} ${product.name} ${saved ? 'to' : 'to'} wishlist`} title={saved ? 'Saved to your wishlist' : 'Save this piece'} disabled={saving} onClick={() => void toggleWishlist()}><Heart size={17} fill={saved ? 'currentColor' : 'none'} /></button>
      </div>
      {feedback && <p className="wishlist-feedback" role="status">{feedback}</p>}
      <div className="price-line"><span>{formatUsd(product.price_usd)}</span><span className="price-khr">{formatKhr(product.price_usd)}</span></div>
    </article>
  )
}
