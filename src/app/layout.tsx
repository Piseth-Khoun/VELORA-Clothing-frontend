import type { Metadata } from 'next'
import { SiteFooter, SiteHeader } from '../components/site-shell'
import './globals.css'

export const metadata: Metadata = {
  title: 'Offset Club — Everyday streetwear, Phnom Penh',
  description: 'Korean-inspired streetwear and everyday essentials, made for Phnom Penh.',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
      </head>
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  )
}
