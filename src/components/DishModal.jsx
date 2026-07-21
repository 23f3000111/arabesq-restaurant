import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Flame, Leaf, Plus, Check } from 'lucide-react'
import { useCart } from '../context/CartContext.jsx'
import { TAG_META } from '../data/menu.js'
import { BRAND } from '../data/info.js'
import { ARMark } from './ui/Ornaments.jsx'

const badgeStyles = {
  gold: 'bg-gold/90 text-emerald-deep',
  crimson: 'bg-crimson text-cream',
  spicy: 'bg-saffron/90 text-emerald-deep',
  veg: 'bg-emerald-light/90 text-cream',
}

/* Roadside-Eatery-style dish pop-up: spring-in card with image, story and a
   Calories / Protein / Carbs / Fat nutrition grid — in the Arabesq palette. */
export default function DishModal({ item, onClose }) {
  const { add } = useCart()
  const [added, setAdded] = useState(false)

  // Esc to close + lock body scroll while open
  useEffect(() => {
    if (!item) return
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [item, onClose])

  const handleAdd = () => {
    add(item, null)
    setAdded(true)
    setTimeout(() => setAdded(false), 1200)
  }

  const nutri = item?.nutri

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-night/70 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={item.name}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-gold/25 card-surface shadow-card [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {/* Close */}
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-night/70 text-cream shadow-md backdrop-blur transition-colors hover:bg-night hover:text-gold"
            >
              <X size={18} />
            </button>

            {/* Header image */}
            <div className="relative h-52 sm:h-60">
              {item.image ? (
                <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_50%_40%,rgba(199,154,62,0.18),transparent_60%)] text-gold/30">
                  <ARMark size={84} />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-night via-night/25 to-transparent" />
              <div className="absolute inset-x-6 bottom-4">
                {item.tags?.length > 0 && (
                  <div className="mb-2 flex flex-wrap gap-1.5">
                    {item.tags.map((t) => {
                      const meta = TAG_META[t]
                      if (!meta) return null
                      const Icon = t === 'spicy' ? Flame : t === 'veg' ? Leaf : null
                      return (
                        <span
                          key={t}
                          className={`flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[0.62rem] font-700 uppercase tracking-wide ${badgeStyles[meta.kind]}`}
                        >
                          {Icon && <Icon size={10} strokeWidth={2.5} />}
                          {meta.label}
                        </span>
                      )
                    })}
                  </div>
                )}
                <h3 className="font-display text-2xl font-800 leading-tight text-cream sm:text-3xl">{item.name}</h3>
              </div>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <span className="font-display text-2xl font-700 text-gold-grad">
                  {BRAND.currency}
                  {item.price.toFixed(2)}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/10 px-3 py-1.5 font-sans text-xs font-600 text-gold">
                  <Flame size={13} /> Made fresh · 100% Halal
                </span>
              </div>

              <p className="mt-4 font-sans text-[15px] leading-relaxed text-cream/70">{item.desc}</p>

              {item.serves && (
                <p className="mt-2 text-xs uppercase tracking-wider text-cream/50">Serves {item.serves}</p>
              )}

              {/* Nutrition */}
              {nutri && (
                <>
                  <div className="mt-6 flex items-center gap-2">
                    <span className="font-display text-xs font-700 uppercase tracking-widest text-gold">Nutrition</span>
                    <span className="text-[11px] text-cream/45">· per serving (approx.)</span>
                  </div>
                  <div className="mt-3 grid grid-cols-4 gap-2">
                    {[
                      { label: 'Calories', value: String(nutri.kcal) },
                      { label: 'Protein', value: nutri.protein },
                      { label: 'Carbs', value: nutri.carbs },
                      { label: 'Fat', value: nutri.fat },
                    ].map((n) => (
                      <div key={n.label} className="rounded-2xl border border-gold/15 bg-emerald-deep/50 p-3 text-center">
                        <div className="font-display text-lg font-700 leading-none text-cream">{n.value}</div>
                        <div className="mt-1 text-[10px] uppercase tracking-wider text-cream/55">{n.label}</div>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {/* Add to cart */}
              <button
                onClick={handleAdd}
                className={`mt-6 flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 font-sans text-sm font-700 uppercase tracking-wider transition-all duration-300 ${
                  added ? 'bg-emerald-light text-cream' : 'bg-gold-grad text-emerald-deep hover:brightness-105'
                }`}
              >
                {added ? <Check size={16} strokeWidth={3} /> : <Plus size={16} strokeWidth={3} />}
                {added ? 'Added to cart' : `Add to cart · ${BRAND.currency}${item.price.toFixed(2)}`}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
