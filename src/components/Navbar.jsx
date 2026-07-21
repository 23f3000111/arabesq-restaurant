import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingBag, Menu as MenuIcon, X, Sun, Moon } from 'lucide-react'
import { useCart } from '../context/CartContext.jsx'
import { useTheme } from '../context/ThemeContext.jsx'

const LINKS = [
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Reserve', href: '#reserve' },
  { label: 'Visit', href: '#visit' },
]

function ThemeToggle({ className = '' }) {
  const { theme, toggle } = useTheme()
  const isDark = theme !== 'light'
  return (
    <button
      onClick={toggle}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={isDark ? 'Light theme' : 'Dark theme'}
      className={`grid h-11 w-11 place-items-center rounded-full border border-gold/40 text-cream transition-colors hover:bg-gold/10 hover:text-gold ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isDark ? 'sun' : 'moon'}
          initial={{ rotate: -90, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          exit={{ rotate: 90, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="grid place-items-center"
        >
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </motion.span>
      </AnimatePresence>
    </button>
  )
}

export default function Navbar() {
  const { count, openCart } = useCart()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (href) => {
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.header
      initial={{ y: -90 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-teal/90 py-2.5 shadow-card backdrop-blur-xl' : 'bg-transparent py-4'
      }`}
    >
      <div className="max-site container-px flex items-center justify-between">
        {/* Brand */}
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-3">
          <img
            src="images/logo.jpg"
            alt="Arabesq logo"
            className="h-11 w-11 rounded-full border border-gold/40 object-cover shadow-gold-lg"
          />
          <span className="text-left leading-none">
            <span className="block font-display text-lg font-700 tracking-[0.22em] text-gold-grad">ARABESQ</span>
            <span className="block font-sans text-[0.55rem] uppercase tracking-[0.4em] text-cream/60">
              Restaurant & Catering
            </span>
          </span>
        </button>

        {/* Desktop links */}
        <nav className="hidden items-center gap-8 lg:flex">
          {LINKS.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="group relative font-sans text-sm font-500 uppercase tracking-wider text-cream/80 transition-colors hover:text-gold"
            >
              {l.label}
              <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button
            onClick={openCart}
            aria-label={`Open cart, ${count} items`}
            className="relative grid h-11 w-11 place-items-center rounded-full border border-gold/40 text-cream transition-colors hover:bg-gold/10 hover:text-gold"
          >
            <ShoppingBag size={19} />
            <AnimatePresence>
              {count > 0 && (
                <motion.span
                  key={count}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -right-1 -top-1 grid h-5 min-w-[20px] place-items-center rounded-full bg-crimson px-1 text-[0.65rem] font-700 text-white"
                >
                  {count}
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          <button onClick={() => go('#menu')} className="btn-gold hidden sm:inline-flex">
            Order Now
          </button>

          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="grid h-11 w-11 place-items-center rounded-full border border-gold/40 text-cream lg:hidden"
          >
            {open ? <X size={20} /> : <MenuIcon size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden lg:hidden"
          >
            <div className="container-px mt-3 flex flex-col gap-1 border-t border-gold/15 pt-3">
              {LINKS.map((l) => (
                <button
                  key={l.href}
                  onClick={() => go(l.href)}
                  className="rounded-xl px-4 py-3 text-left font-sans text-sm uppercase tracking-wider text-cream/85 transition-colors hover:bg-gold/10 hover:text-gold"
                >
                  {l.label}
                </button>
              ))}
              <button onClick={() => go('#menu')} className="btn-gold mt-2 w-full">
                Order Now
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
