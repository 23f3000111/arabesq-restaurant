import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Star, MapPin, Flame } from 'lucide-react'
import { CornerFlourish } from './ui/Ornaments.jsx'

const scrollTo = (sel) => document.querySelector(sel)?.scrollIntoView({ behavior: 'smooth' })

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 120])
  const textY = useTransform(scrollYProgress, [0, 1], [0, 80])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section ref={ref} id="home" className="relative min-h-[100svh] overflow-hidden pt-28 lg:pt-24">
      {/* SVG arch clip definition */}
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <defs>
          <clipPath id="mughalArch" clipPathUnits="objectBoundingBox">
            <path d="M0,1 L0,0.5 Q0,0.08 0.5,0 Q1,0.08 1,0.5 L1,1 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* ambient glow */}
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-gold/10 blur-[120px]" />
      <div className="pointer-events-none absolute right-0 top-1/3 h-[28rem] w-[28rem] rounded-full bg-emerald-light/20 blur-[130px]" />

      <div className="max-site container-px relative z-10 grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6">
        {/* Copy */}
        <motion.div style={{ y: textY, opacity: fade }}>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="eyebrow"
          >
            Authentic since the first flame
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-3 font-display text-[2.6rem] font-800 leading-[1.05] text-cream sm:text-6xl lg:text-[4.2rem]"
          >
            The Soul of
            <span className="block text-gold-shimmer">Pakistani Cuisine</span>
            <span className="block text-cream/90">in Kuala Lumpur</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75 }}
            className="mt-6 max-w-xl font-sans text-base leading-relaxed text-cream/75 sm:text-lg"
          >
            100% original recipes, traditional spices and Arabic bread baked fresh — from
            charcoal-kissed mashawi to slow-simmered lamb haneeth. Order online or book your table.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <button onClick={() => scrollTo('#menu')} className="btn-crimson">
              Order Online
            </button>
            <button onClick={() => scrollTo('#reserve')} className="btn-ghost">
              Reserve a Table
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-cream/70"
          >
            <span className="flex items-center gap-2">
              <Flame size={16} className="text-saffron" /> 100% Halal · Charcoal BBQ
            </span>
            <span className="flex items-center gap-2">
              <MapPin size={16} className="text-gold" /> Glo Damansara, TTDI
            </span>
            <span className="flex items-center gap-2">
              <span className="flex text-gold">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
                ))}
              </span>
              4.6 · loved by KL
            </span>
          </motion.div>
        </motion.div>

        {/* Arch-framed hero image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[420px] lg:max-w-[460px]"
        >
          {/* gold arch outline behind */}
          <div className="absolute -inset-3 text-gold/60">
            <svg viewBox="0 0 100 130" preserveAspectRatio="none" className="h-full w-full">
              <path
                d="M2,128 L2,64 Q2,12 50,4 Q98,12 98,64 L98,128"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.6"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>

          <div
            className="relative aspect-[4/5] overflow-hidden border border-gold/30 shadow-card"
            style={{ clipPath: 'url(#mughalArch)' }}
          >
            <motion.img
              src="/images/478508658_565552703106572_8513782673115068079_n.jpg"
              alt="Arabesq charcoal mixed grill platter, fresh off the coals"
              style={{ y: imgY }}
              className="h-[115%] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-night/70 via-transparent to-transparent" />

            {/* steam */}
            <div className="pointer-events-none absolute inset-x-0 top-10 flex justify-center gap-8">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="h-24 w-1.5 rounded-full bg-cream/30 blur-[3px] animate-steam"
                  style={{ animationDelay: `${i * 1.1}s` }}
                />
              ))}
            </div>
          </div>

          <CornerFlourish className="absolute -left-4 top-8 text-gold/70" />
          <CornerFlourish className="absolute -right-4 top-8 -scale-x-100 text-gold/70" />

          {/* floating rating badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="absolute -bottom-5 -left-3 flex items-center gap-3 rounded-2xl glass px-4 py-3 shadow-card sm:-left-8"
          >
            <div className="grid h-11 w-11 place-items-center rounded-full bg-gold-grad font-display text-lg font-800 text-emerald-deep">
              KB
            </div>
            <div className="leading-tight">
              <p className="font-display text-sm font-700 text-cream">Signature Platter</p>
              <p className="text-xs text-gold">Good for 2–3 · RM159</p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.button
        onClick={() => scrollTo('#menu')}
        style={{ opacity: fade }}
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-cream/50 lg:flex"
        aria-label="Scroll to menu"
      >
        <span className="text-[0.6rem] uppercase tracking-[0.4em]">Scroll</span>
        <span className="h-10 w-px animate-pulse bg-gradient-to-b from-gold to-transparent" />
      </motion.button>
    </section>
  )
}
