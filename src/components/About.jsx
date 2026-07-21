import { motion } from 'framer-motion'
import SectionTitle from './ui/SectionTitle.jsx'
import { BRAND, STATS } from '../data/info.js'
import { useCountUp } from '../hooks/useCountUp.js'

function Stat({ value, suffix, label, decimals }) {
  const { ref, display } = useCountUp(value, { decimals: decimals || 0 })
  return (
    <div ref={ref} className="text-center">
      <p className="font-display text-3xl font-800 text-gold-grad sm:text-4xl">
        {display}
        <span className="text-saffron">{suffix}</span>
      </p>
      <p className="mt-1 text-xs uppercase tracking-wider text-cream/60">{label}</p>
    </div>
  )
}

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="max-site container-px grid items-center gap-12 lg:grid-cols-2">
        {/* Image collage */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="overflow-hidden rounded-[2rem] border border-gold/25 shadow-card">
            <img src="/images/557738690_745821945079646_376401070371579309_n.jpg" alt="A generous spread of Arabic dishes shared with family at Arabesq" className="h-[26rem] w-full object-cover" />
          </div>
          <div className="absolute -bottom-8 -right-2 hidden w-44 overflow-hidden rounded-2xl border-2 border-gold/40 shadow-card sm:block">
            <img src="/images/476013390_562009056794270_848557564565464181_n.jpg" alt="Slow-cooked lamb haneeth, falling off the bone" className="h-32 w-full object-cover" />
          </div>
          <div className="absolute -left-5 -top-6 hidden h-24 w-24 rotate-3 items-center justify-center rounded-2xl bg-gold-grad text-center font-display font-800 text-emerald-deep shadow-gold-lg sm:flex">
            <span className="leading-tight">
              Est.
              <br />
              KL
            </span>
          </div>
        </motion.div>

        {/* Story */}
        <div>
          <SectionTitle
            align="left"
            kicker="Our story"
            title="A 100% Original Taste of Pakistan"
          />
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-5 font-sans leading-relaxed text-cream/75"
          >
            {BRAND.story}
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="mt-4 font-script text-xl italic text-gold/90"
          >
            “{BRAND.positioning}”
          </motion.p>

          <div className="mt-10 grid grid-cols-2 gap-6 border-t border-gold/15 pt-8 sm:grid-cols-4">
            {STATS.map((s) => (
              <Stat key={s.label} {...s} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
