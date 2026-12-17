'use client'

import { MotionConfig } from 'motion/react'
import Marquee from './components/Marquee'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Products from './components/Products'
import Inks from './components/Inks'
import Process from './components/Process'
import Work from './components/Work'
import Workshops from './components/Workshops'
import Studio from './components/Studio'
import Footer from './components/Footer'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Marquee /><Navbar />
      <main><Hero /><Products /><Inks /><Process /><Work /><Workshops /><Studio /></main>
      <Footer />
    </MotionConfig>
  )
}
