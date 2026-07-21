import { motion } from 'framer-motion'
import { Clock, Check, Sparkles } from 'lucide-react'
import { SET_LUNCH } from '../data/menu.js'
import { BRAND } from '../data/info.js'

const scrollTo = (sel) => document.querySelector(sel)?.scrollIntoView({ behavior: 'smooth' })

export default function Deals() {
  return (
    <section id="deals" className="relative py-12 sm:py-16">
      <div className="max-site container-px">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-[2rem] border border-gold/30 bg-emerald-grad p-8 shadow-card sm:p-12"
        >
          {/* corner discount badge */}
          <div className="absolute -right-12 top-7 rotate-45 bg-crimson px-14 py-1.5 text-center text-xs font-700 uppercase tracking-widest text-cream shadow-lg">
            {SET_LUNCH.discount}
          </div>
          <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-gold/10 blur-3xl" />

          <div className="relative grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
            <div>
              <p className="eyebrow flex items-center gap-2">
                <Sparkles size={18} /> Feasts & catering
              </p>
              <h3 className="mt-2 font-display text-3xl font-800 leading-tight text-cream sm:text-4xl">
                Family Feast from{' '}
                <span className="text-gold-shimmer">
                  {BRAND.currency}
                  {SET_LUNCH.price.toFixed(2)}
                </span>
              </h3>
              <p className="mt-3 flex items-center gap-2 text-sm text-cream/70">
                <Clock size={16} className="text-gold" /> {SET_LUNCH.window} · {SET_LUNCH.includes}
              </p>

              <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {SET_LUNCH.meals.map((m) => (
                  <li key={m} className="flex items-center gap-2.5 text-sm text-cream/85">
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-gold/20 text-gold">
                      <Check size={12} strokeWidth={3} />
                    </span>
                    {m}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <button onClick={() => scrollTo('#menu')} className="btn-gold">
                  Order the Feast
                </button>
                <button onClick={() => scrollTo('#reserve')} className="btn-ghost">
                  Enquire Catering
                </button>
              </div>
            </div>

            {/* Ramadan / second offer card */}
            <div className="relative">
              <div className="overflow-hidden rounded-3xl border border-gold/25">
                <img src="/images/479720624_567136962948146_2279499599582474830_n.jpg" alt="Charcoal-grilled chicken, part of the Arabesq Family Feast" className="h-64 w-full object-cover lg:h-72" />
                <div className="absolute inset-0 bg-gradient-to-t from-night via-night/30 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6">
                  <p className="font-script text-xl italic text-gold">for your events</p>
                  <p className="font-display text-2xl font-700 text-cream">Arabesq Catering</p>
                  <p className="mt-1 text-sm text-cream/75">
                    Weddings, kenduri & corporate events — full Arabian spreads delivered and set up.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
