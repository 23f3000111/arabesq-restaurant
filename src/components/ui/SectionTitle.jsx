import { motion } from 'framer-motion'
import { OrnamentDivider } from './Ornaments.jsx'

export default function SectionTitle({ kicker, title, blurb, align = 'center', light = false }) {
  const isCenter = align === 'center'
  return (
    <div className={isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl text-left'}>
      {kicker && (
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5 }}
          className="eyebrow"
        >
          {kicker}
        </motion.p>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6, delay: 0.05 }}
        className={`mt-2 font-display text-3xl font-700 leading-tight sm:text-4xl lg:text-5xl ${
          light ? 'text-cream' : 'text-cream'
        }`}
      >
        {title}
      </motion.h2>
      {isCenter && <OrnamentDivider className="mt-5" />}
      {blurb && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className={`mt-4 font-sans text-base leading-relaxed text-cream/70 ${isCenter ? 'mx-auto' : ''}`}
        >
          {blurb}
        </motion.p>
      )}
    </div>
  )
}
