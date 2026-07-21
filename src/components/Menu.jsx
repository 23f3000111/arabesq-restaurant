import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingBag } from 'lucide-react'
import SectionTitle from './ui/SectionTitle.jsx'
import MenuCard from './MenuCard.jsx'
import DishModal from './DishModal.jsx'
import { CATEGORIES } from '../data/menu.js'
import { useCart } from '../context/CartContext.jsx'

export default function Menu() {
  const [active, setActive] = useState(CATEGORIES[0].id)
  const [selected, setSelected] = useState(null)
  const { count, openCart } = useCart()
  const category = CATEGORIES.find((c) => c.id === active)

  return (
    <section id="menu" className="relative py-20 sm:py-28">
      <div className="max-site container-px">
        <SectionTitle
          kicker="The menu"
          title="Order Your Feast"
          blurb="Tap any dish for its story and nutrition, add to the cart and check out in seconds — we’ll take it from there on WhatsApp."
        />

        {/* Category tabs */}
        <div className="sticky top-[68px] z-30 -mx-5 mt-10 px-5 sm:mx-0 sm:px-0">
          <div className="flex gap-2 overflow-x-auto rounded-2xl border border-gold/15 bg-teal/80 p-2 backdrop-blur-xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                onClick={() => setActive(c.id)}
                className={`relative shrink-0 rounded-xl px-4 py-2.5 text-sm font-600 transition-colors ${
                  active === c.id ? 'text-emerald-deep' : 'text-cream/70 hover:text-gold'
                }`}
              >
                {active === c.id && (
                  <motion.span
                    layoutId="menu-tab"
                    className="absolute inset-0 rounded-xl bg-gold-grad"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative whitespace-nowrap">{c.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Category intro */}
        <div className="mt-10 text-center">
          <p className="font-script text-2xl italic text-gold">{category.kicker}</p>
          <p className="mx-auto mt-1 max-w-xl text-sm text-cream/65">{category.blurb}</p>
        </div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {category.items.map((item) => (
              <MenuCard key={item.id} item={item} onOpen={() => setSelected(item)} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Dish detail + nutrition pop-up */}
      <DishModal item={selected} onClose={() => setSelected(null)} />

      {/* Floating "view cart" pill on mobile when items present */}
      <AnimatePresence>
        {count > 0 && (
          <motion.button
            initial={{ y: 90, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 90, opacity: 0 }}
            onClick={openCart}
            className="btn-crimson fixed bottom-6 left-1/2 z-40 -translate-x-1/2 shadow-card lg:hidden"
          >
            <ShoppingBag size={16} /> View Cart · {count}
          </motion.button>
        )}
      </AnimatePresence>
    </section>
  )
}
