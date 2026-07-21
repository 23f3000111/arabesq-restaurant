import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import SectionTitle from './ui/SectionTitle.jsx'
import { GALLERY } from '../data/gallery.js'

const spanClass = {
  wide: 'sm:col-span-2',
  tall: 'sm:row-span-2',
  normal: '',
}

export default function Gallery() {
  const [active, setActive] = useState(null)

  return (
    <section id="gallery" className="relative py-20 sm:py-28">
      <div className="max-site container-px">
        <SectionTitle kicker="Feast your eyes" title="From Our Kitchen" blurb="Charcoal, spice and Arabian colour — a glimpse of what lands on your table." />

        <div className="mt-12 grid auto-rows-[180px] grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {GALLERY.map((g, i) => (
            <motion.button
              key={g.src}
              layoutId={`gallery-${i}`}
              onClick={() => setActive(i)}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.05 }}
              className={`group relative overflow-hidden rounded-2xl border border-gold/15 ${spanClass[g.span]}`}
            >
              <img src={g.src} alt={g.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/10 to-transparent opacity-70 transition-opacity group-hover:opacity-90" />
              <span className="absolute bottom-3 left-3 right-3 text-left font-display text-sm font-600 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                {g.title}
              </span>
              <span className="absolute right-3 top-3 h-2 w-2 rounded-full bg-gold opacity-0 transition-opacity group-hover:opacity-100" />
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-night/90 p-5 backdrop-blur"
          >
            <button
              onClick={() => setActive(null)}
              aria-label="Close image"
              className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full border border-gold/40 text-cream hover:bg-gold/10"
            >
              <X size={20} />
            </button>
            <motion.figure
              layoutId={`gallery-${active}`}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-3xl overflow-hidden rounded-2xl border border-gold/30 shadow-card"
            >
              <img src={GALLERY[active].src} alt={GALLERY[active].title} className="max-h-[80vh] w-full object-contain" />
              <figcaption className="bg-teal px-5 py-3 text-center font-script text-xl italic text-gold">
                {GALLERY[active].title}
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
