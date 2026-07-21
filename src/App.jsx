import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { ThemeProvider } from './context/ThemeContext.jsx'
import { CartProvider } from './context/CartContext.jsx'
import Loader from './components/Loader.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import About from './components/About.jsx'
import Deals from './components/Deals.jsx'
import Menu from './components/Menu.jsx'
import Gallery from './components/Gallery.jsx'
import Reviews from './components/Reviews.jsx'
import Reservation from './components/Reservation.jsx'
import LocationContact from './components/LocationContact.jsx'
import Footer from './components/Footer.jsx'
import CartDrawer from './components/CartDrawer.jsx'
import Checkout from './components/Checkout.jsx'
import WhatsAppBot from './components/WhatsAppBot.jsx'

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const t = setTimeout(() => setLoading(false), reduced ? 300 : 2500)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    document.body.style.overflow = loading ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [loading])

  return (
    <ThemeProvider>
    <CartProvider>
      <AnimatePresence>{loading && <Loader key="loader" />}</AnimatePresence>

      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <Marquee />
          <About />
          <Deals />
          <Menu />
          <Gallery />
          <Reviews />
          <Reservation />
          <LocationContact />
        </main>
        <Footer />
      </div>

      <CartDrawer />
      <Checkout />
      <WhatsAppBot />
    </CartProvider>
    </ThemeProvider>
  )
}
