import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { BRAND } from '../data/info.js'

function WAGlyph({ size = 26 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
      <path d="M16 3C9.4 3 4 8.4 4 15c0 2.1.6 4.2 1.6 6L4 29l8.2-1.6c1.7.9 3.6 1.4 5.6 1.4h.2C24.6 28.8 30 23.4 30 16.8 30 9.4 24.6 3 16 3zm0 23.6c-1.8 0-3.5-.5-5-1.3l-.4-.2-4.3.8.9-4.2-.3-.4C6 19.4 5.4 17.2 5.4 15 5.4 9.2 10.2 4.6 16 4.6c2.8 0 5.4 1.1 7.4 3.1 2 2 3.1 4.6 3.1 7.4 0 5.8-4.8 11.5-10.5 11.5zm6.1-8.4c-.3-.2-1.9-1-2.2-1.1-.3-.1-.5-.2-.8.2-.2.3-.9 1.1-1.1 1.3-.2.2-.4.2-.7.1-1.8-.9-3-1.6-4.2-3.6-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.6s-.8-1.9-1.1-2.6c-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.6.1-.9.4-.3.3-1.2 1.2-1.2 2.9 0 1.7 1.2 3.3 1.4 3.6.2.2 2.4 3.7 5.9 5.1 2.2.9 3 1 4.1.9.7-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.2-.6-.4z" />
    </svg>
  )
}

const WA_TEXT = encodeURIComponent(
  "Assalamualaikum Arabesq! 👋 I'd like to place an order / ask about your menu."
)

// Simple "Let's chat" launcher — one tap opens WhatsApp directly.
export default function WhatsAppBot() {
  const [nudge, setNudge] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setNudge(true), 4500)
    return () => clearTimeout(t)
  }, [])

  const openWhatsApp = () => {
    window.open(`https://wa.me/${BRAND.whatsapp}?text=${WA_TEXT}`, '_blank', 'noopener')
  }

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-3">
      <AnimatePresence>
        {nudge && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="flex items-center gap-2 rounded-2xl rounded-br-sm bg-white px-4 py-2.5 text-sm text-emerald-deep shadow-card"
          >
            <button onClick={openWhatsApp} className="text-left font-600">
              Let’s chat on WhatsApp 🍽️
            </button>
            <button
              onClick={() => setNudge(false)}
              aria-label="Dismiss"
              className="grid h-5 w-5 shrink-0 place-items-center rounded-full text-emerald-deep/50 hover:bg-black/5 hover:text-emerald-deep"
            >
              <X size={13} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={openWhatsApp}
        whileTap={{ scale: 0.9 }}
        aria-label="Chat with Arabesq on WhatsApp"
        className="relative grid h-16 w-16 place-items-center rounded-full text-white shadow-[0_10px_30px_-6px_rgba(37,211,102,0.6)]"
        style={{ background: 'linear-gradient(145deg,#25D366,#128C7E)' }}
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-30" />
        <WAGlyph />
      </motion.button>
    </div>
  )
}
