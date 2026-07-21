import { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, Check, Flame, Leaf, Eye } from 'lucide-react'
import { useCart } from '../context/CartContext.jsx'
import { TAG_META } from '../data/menu.js'
import { BRAND } from '../data/info.js'
import { ARMark } from './ui/Ornaments.jsx'

function Badge({ tag }) {
  const meta = TAG_META[tag]
  if (!meta) return null
  const styles = {
    gold: 'bg-gold/90 text-emerald-deep',
    crimson: 'bg-crimson text-white',
    spicy: 'bg-saffron/90 text-emerald-deep',
    veg: 'bg-emerald-light/90 text-cream',
  }
  const Icon = tag === 'spicy' ? Flame : tag === 'veg' ? Leaf : null
  return (
    <span className={`flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[0.62rem] font-700 uppercase tracking-wide ${styles[meta.kind]}`}>
      {Icon && <Icon size={10} strokeWidth={2.5} />}
      {meta.label}
    </span>
  )
}

export default function MenuCard({ item, onOpen }) {
  const { add } = useCart()
  const [variant, setVariant] = useState(item.variants ? item.variants[0] : null)
  const [added, setAdded] = useState(false)

  const price = variant ? variant.price : item.price

  const handleAdd = () => {
    add(item, variant)
    setAdded(true)
    setTimeout(() => setAdded(false), 1200)
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -6 }}
      className="group relative flex flex-col overflow-hidden rounded-3xl card-surface shadow-card transition-shadow duration-300 hover:shadow-gold-lg"
    >
      {/* media — click to open details + nutrition */}
      <button
        type="button"
        onClick={onOpen}
        aria-label={`View ${item.name} details and nutrition`}
        className="relative block h-44 w-full overflow-hidden text-left"
      >
        {item.image ? (
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_50%_40%,rgba(199,154,62,0.18),transparent_60%)] text-gold/30">
            <ARMark size={64} />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-deep/80 via-transparent to-transparent" />
        {item.tags?.length > 0 && (
          <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
            {item.tags.map((t) => (
              <Badge key={t} tag={t} />
            ))}
          </div>
        )}
        {item.serves && (
          <span className="absolute bottom-3 right-3 rounded-full bg-night/70 px-2.5 py-0.5 text-[0.62rem] font-600 uppercase tracking-wide text-white/80 backdrop-blur">
            {item.serves}
          </span>
        )}
        {/* hover hint */}
        <span className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-night/70 px-3 py-1 text-[0.62rem] font-600 uppercase tracking-wide text-white/90 opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
          <Eye size={12} /> Details &amp; nutrition
        </span>
      </button>

      {/* body */}
      <div className="flex flex-1 flex-col p-5">
        <h3
          onClick={onOpen}
          className="cursor-pointer font-display text-lg font-700 leading-tight text-cream transition-colors hover:text-gold"
        >
          {item.name}
        </h3>
        <p className="mt-1.5 line-clamp-2 flex-1 text-sm leading-relaxed text-cream/65">{item.desc}</p>

        {/* variants */}
        {item.variants && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {item.variants.map((v) => (
              <button
                key={v.label}
                onClick={() => setVariant(v)}
                className={`rounded-full border px-2.5 py-1 text-[0.7rem] font-600 transition-colors ${
                  variant?.label === v.label
                    ? 'border-gold bg-gold/15 text-gold'
                    : 'border-cream/15 text-cream/60 hover:border-gold/50'
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
        )}

        {/* footer */}
        <div className="mt-4 flex items-center justify-between">
          <p className="font-display text-xl font-700 text-gold-grad">
            {BRAND.currency}
            {price.toFixed(2)}
          </p>
          <button
            onClick={handleAdd}
            aria-label={`Add ${item.name} to cart`}
            className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-700 uppercase tracking-wider transition-all duration-300 ${
              added ? 'bg-emerald-light text-cream' : 'bg-gold-grad text-emerald-deep hover:brightness-105'
            }`}
          >
            {added ? <Check size={15} strokeWidth={3} /> : <Plus size={15} strokeWidth={3} />}
            {added ? 'Added' : 'Add'}
          </button>
        </div>
      </div>
    </motion.article>
  )
}
