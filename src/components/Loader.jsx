import { motion } from 'framer-motion'
import { ARMark } from './ui/Ornaments.jsx'

const ease = [0.76, 0, 0.24, 1]

export default function Loader() {
  return (
    <motion.div
      className="fixed inset-0 z-[120] overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 1 }}
    >
      {/* Two arch "doors" that part to reveal the site */}
      <motion.div
        className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-br from-emerald to-night"
        initial={{ x: 0 }}
        exit={{ x: '-101%' }}
        transition={{ duration: 0.9, ease, delay: 0.1 }}
      />
      <motion.div
        className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-bl from-emerald to-night"
        initial={{ x: 0 }}
        exit={{ x: '101%' }}
        transition={{ duration: 0.9, ease, delay: 0.1 }}
      />
      {/* center seam glow */}
      <div className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-gold/40" />

      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center gap-5"
        exit={{ opacity: 0, scale: 1.08 }}
        transition={{ duration: 0.4, ease }}
      >
        <motion.div
          initial={{ scale: 0.6, opacity: 0, rotate: -8 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ duration: 0.9, ease }}
          className="text-gold"
        >
          <ARMark size={76} />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="text-center"
        >
          <h1 className="font-display text-3xl font-800 tracking-[0.3em] text-gold-shimmer sm:text-4xl">
            ARABESQ
          </h1>
          <p className="mt-1 font-sans text-[0.6rem] uppercase tracking-[0.55em] text-cream/70 sm:text-xs">
            Restaurant & Catering
          </p>
        </motion.div>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 120 }}
          transition={{ duration: 1.6, delay: 0.5, ease: 'easeInOut' }}
          className="h-px overflow-hidden bg-gold/30"
        >
          <div className="h-full w-full animate-shimmer bg-gradient-to-r from-transparent via-gold to-transparent" />
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
