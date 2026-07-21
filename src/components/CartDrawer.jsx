import { motion, AnimatePresence } from 'framer-motion'
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react'
import { useCart } from '../context/CartContext.jsx'
import { BRAND } from '../data/info.js'

const scrollTo = (sel) => document.querySelector(sel)?.scrollIntoView({ behavior: 'smooth' })

export default function CartDrawer() {
  const { lines, subtotal, count, isCartOpen, closeCart, inc, dec, remove, openCheckout } = useCart()

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-[70] bg-night/70 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 36 }}
            className="fixed right-0 top-0 z-[80] flex h-full w-full max-w-md flex-col border-l border-gold/25 bg-teal shadow-card"
            role="dialog"
            aria-label="Your order"
          >
            {/* header */}
            <div className="flex items-center justify-between border-b border-gold/15 px-6 py-5">
              <div className="flex items-center gap-3">
                <ShoppingBag className="text-gold" size={20} />
                <h2 className="font-display text-xl font-700 text-cream">
                  Your Order {count > 0 && <span className="text-gold">· {count}</span>}
                </h2>
              </div>
              <button
                onClick={closeCart}
                aria-label="Close cart"
                className="grid h-9 w-9 place-items-center rounded-full border border-gold/30 text-cream hover:bg-gold/10"
              >
                <X size={18} />
              </button>
            </div>

            {/* body */}
            {lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
                <div className="grid h-20 w-20 place-items-center rounded-full border border-gold/20 text-gold/50">
                  <ShoppingBag size={32} />
                </div>
                <p className="font-display text-lg text-cream">Your plate is empty</p>
                <p className="text-sm text-cream/60">Add a few dishes from the menu and they’ll show up here.</p>
                <button
                  onClick={() => {
                    closeCart()
                    scrollTo('#menu')
                  }}
                  className="btn-gold mt-2"
                >
                  Browse the Menu
                </button>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto px-6 py-5">
                <ul className="space-y-3">
                  <AnimatePresence initial={false}>
                    {lines.map((l) => (
                      <motion.li
                        key={l.key}
                        layout
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                        className="flex items-center gap-3 rounded-2xl border border-gold/15 bg-emerald/40 p-3"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-600 text-cream">
                            {l.name}
                            {l.variant && <span className="text-gold"> · {l.variant}</span>}
                          </p>
                          <p className="text-sm text-gold">
                            {BRAND.currency}
                            {l.price.toFixed(2)}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 rounded-full border border-gold/25 px-1">
                          <button onClick={() => dec(l.key)} aria-label="Decrease" className="grid h-7 w-7 place-items-center text-cream hover:text-gold">
                            <Minus size={14} />
                          </button>
                          <span className="w-5 text-center font-600 text-cream">{l.qty}</span>
                          <button onClick={() => inc(l.key)} aria-label="Increase" className="grid h-7 w-7 place-items-center text-cream hover:text-gold">
                            <Plus size={14} />
                          </button>
                        </div>
                        <button
                          onClick={() => remove(l.key)}
                          aria-label={`Remove ${l.name}`}
                          className="grid h-8 w-8 place-items-center rounded-full text-cream/40 hover:bg-crimson/15 hover:text-crimson-light"
                        >
                          <Trash2 size={15} />
                        </button>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              </div>
            )}

            {/* footer */}
            {lines.length > 0 && (
              <div className="border-t border-gold/15 px-6 py-5">
                <div className="flex items-center justify-between">
                  <span className="text-sm uppercase tracking-wider text-cream/60">Subtotal</span>
                  <span className="font-display text-2xl font-800 text-gold-grad">
                    {BRAND.currency}
                    {subtotal.toFixed(2)}
                  </span>
                </div>
                <p className="mt-1 text-xs text-cream/50">Taxes & delivery confirmed on WhatsApp.</p>
                <button onClick={openCheckout} className="btn-crimson mt-4 w-full">
                  Checkout
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
