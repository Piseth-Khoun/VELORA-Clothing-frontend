'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { Menu, Search, ShoppingBag, UserRound, X } from 'lucide-react'
import { useState } from 'react'
import { getAccessToken } from '../services'

const links = [
  ['Shop', '/shop'],
  ['New arrivals', '/shop?sort=new'],
  ['Our story', '/#story'],
]

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()
  if (['/login', '/register', '/forgot-password', '/reset-password'].includes(pathname)) return null

  function accountClick() {
    router.push(getAccessToken() ? '/account' : '/login')
  }

  return (
    <>
      <div className="announcement">Delivery available across Phnom Penh <span>·</span> USD / KHR</div>
      <header className="site-header">
        <button className="icon-button mobile-menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <Link className="wordmark" href="/" aria-label="Offset Club home">OFFSET<span>CLUB</span></Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(([label, href]) => <Link className={pathname === href ? 'nav-active' : ''} key={label} href={href}>{label}</Link>)}
        </nav>
        <div className="header-actions">
          <Link className="icon-button search-action" href="/shop" aria-label="Search products"><Search size={19} /></Link>
          <button className="icon-button" aria-label="Your account" onClick={accountClick}><UserRound size={19} /></button>
          <Link className="icon-button bag-action" href="/cart" aria-label="Shopping bag"><ShoppingBag size={19} /><span>Bag</span></Link>
        </div>
      </header>
      {menuOpen && <nav className="mobile-nav" aria-label="Mobile navigation">{links.map(([label, href]) => <Link key={label} onClick={() => setMenuOpen(false)} href={href}>{label}</Link>)}</nav>}
    </>
  )
}

export function SiteFooter() {
  const pathname = usePathname()
  if (['/login', '/register', '/forgot-password', '/reset-password'].includes(pathname)) return null
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <Link className="wordmark footer-wordmark" href="/">OFFSET<span>CLUB</span></Link>
        <p>Dress like you mean it.<br />Made for the streets, made to last.</p>
        <div className="footer-links"><Link href="/shop">Shop all</Link><Link href="/account/orders">Order history</Link><Link href="/login">Account</Link></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Offset Club, Phnom Penh</span><span>USD · KHR&nbsp;&nbsp; / &nbsp;&nbsp; Built for the everyday</span></div>
    </footer>
  )
}
