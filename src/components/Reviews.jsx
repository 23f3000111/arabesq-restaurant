import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react'
import SectionTitle from './ui/SectionTitle.jsx'
import { TESTIMONIALS } from '../data/testimonials.js'

export default function Reviews() {
  const [i, setI] = useState(0)
  const [dir, setDir] = useState(1)
  const n = TESTIMONIALS.length

  const go = (next) => {
    setDir(next > i || (i === n - 1 && next === 0) ? 1 : -1)
    setI((next + n) % n)
  }

  useEffect(() => {
    const t = setInterval(() => {
      setDir(1)
      setI((p) => (p + 1) % n)
    }, 6000)
    return () => clearInterval(t)
  }, [n])

  const t = TESTIMONIALS[i]

  return (
    <section id="reviews" className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/5 blur-[120px]" />
      <div className="max-site container-px relative">
        <SectionTitle kicker="Loved in Shah Alam" title="Guests Who Keep Coming Back" />

        <div className="relative mx-auto mt-12 max-w-3xl">
          <Quote className="mx-auto mb-4 text-gold/40" size={48} />
          <div className="relative min-h-[220px] sm:min-h-[200px]">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.blockquote
                key={i}
                custom={dir}
                initial={{ opacity: 0, x: dir * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -40 }}
                transition={{ duration: 0.4 }}
                className="text-center"
              >
                <div className="mb-5 flex justify-center gap-1 text-gold">
                  {[...Array(5)].map((_, s) => (
                    <Star key={s} size={18} fill={s < t.rating ? 'currentColor' : 'none'} strokeWidth={s < t.rating ? 0 : 1.5} className={s < t.rating ? '' : 'text-cream/25'} />
                  ))}
                </div>
                <p className="font-script text-2xl italic leading-relaxed text-cream sm:text-3xl">“{t.quote}”</p>
                <footer className="mt-6">
                  <p className="font-display text-lg font-700 text-gold-grad">{t.name}</p>
                  <p className="text-sm text-cream/55">{t.location}</p>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          {/* controls */}
          <div className="mt-8 flex items-center justify-center gap-5">
            <button onClick={() => go(i - 1)} aria-label="Previous review" className="grid h-10 w-10 place-items-center rounded-full border border-gold/30 text-cream hover:bg-gold/10 hover:text-gold">
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, d) => (
                <button
                  key={d}
                  onClick={() => go(d)}
                  aria-label={`Go to review ${d + 1}`}
                  className={`h-2 rounded-full transition-all ${d === i ? 'w-7 bg-gold' : 'w-2 bg-cream/25 hover:bg-cream/50'}`}
                />
              ))}
            </div>
            <button onClick={() => go(i + 1)} aria-label="Next review" className="grid h-10 w-10 place-items-center rounded-full border border-gold/30 text-cream hover:bg-gold/10 hover:text-gold">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
