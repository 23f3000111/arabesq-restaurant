import { useEffect, useRef, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Send, MessageCircle } from 'lucide-react'
import { useCart } from '../context/CartContext.jsx'
import { BRAND } from '../data/info.js'
import { CATEGORIES } from '../data/menu.js'

function WAGlyph({ size = 26 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
      <path d="M16 3C9.4 3 4 8.4 4 15c0 2.1.6 4.2 1.6 6L4 29l8.2-1.6c1.7.9 3.6 1.4 5.6 1.4h.2C24.6 28.8 30 23.4 30 16.8 30 9.4 24.6 3 16 3zm0 23.6c-1.8 0-3.5-.5-5-1.3l-.4-.2-4.3.8.9-4.2-.3-.4C6 19.4 5.4 17.2 5.4 15 5.4 9.2 10.2 4.6 16 4.6c2.8 0 5.4 1.1 7.4 3.1 2 2 3.1 4.6 3.1 7.4 0 5.8-4.8 11.5-10.5 11.5zm6.1-8.4c-.3-.2-1.9-1-2.2-1.1-.3-.1-.5-.2-.8.2-.2.3-.9 1.1-1.1 1.3-.2.2-.4.2-.7.1-1.8-.9-3-1.6-4.2-3.6-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.6s-.8-1.9-1.1-2.6c-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.6.1-.9.4-.3.3-1.2 1.2-1.2 2.9 0 1.7 1.2 3.3 1.4 3.6.2.2 2.4 3.7 5.9 5.1 2.2.9 3 1 4.1.9.7-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.2-.6-.4z" />
    </svg>
  )
}

/* ── tiny client-side "brain": keyword intents over the live menu data ── */
const BESTSELLERS = CATEGORIES.flatMap((c) => c.items)
  .filter((i) => i.tags?.includes('bestseller') || i.tags?.includes('chef'))
  .slice(0, 5)

const bestsellerLines = BESTSELLERS.map(
  (i) => `• ${i.name} — ${BRAND.currency}${i.price.toFixed(2)}`
).join('\n')

const DEFAULT_OPTIONS = [
  { label: '🍽️ What do you serve?', intent: 'menu' },
  { label: '⭐ Bestsellers', intent: 'popular' },
  { label: '🛒 How do I order?', intent: 'order' },
  { label: '📅 Book a table', intent: 'reserve' },
  { label: '📍 Location & hours', intent: 'location' },
]

const INTENTS = {
  greet: {
    match: /salam|assalam|hello|\bhi\b|\bhey\b|good (morning|evening|afternoon)/i,
    replies: ['Wa alaikum salam! 👋 Welcome to Arabesq.', 'Ask me anything — menu, prices, ordering, booking or catering.'],
    options: DEFAULT_OPTIONS,
  },
  menu: {
    match: /menu|serve|food|eat|dish|cuisine|what.*(have|got)/i,
    replies: [
      'We serve authentic Arabic & Middle-Eastern cuisine 😋',
      'Mandi & kabsa rice, charcoal mashawi (grills), shawarma & wraps, mezze like hummus & falafel, slow-cooked stews, Arabic breads, kunafa & desserts, and fresh juices.',
    ],
    options: [
      { label: 'Show me the menu', act: 'scroll:#menu' },
      { label: '⭐ Bestsellers', intent: 'popular' },
    ],
  },
  popular: {
    match: /best|popular|recommend|signature|famous|top|special/i,
    replies: ['Our guests love these 🌟', bestsellerLines],
    options: [
      { label: 'Take me to the menu', act: 'scroll:#menu' },
      { label: '🛒 How do I order?', intent: 'order' },
    ],
  },
  price: {
    match: /price|cost|how much|expensive|cheap|rm\b/i,
    replies: [
      `Mains run roughly ${BRAND.currency}12–${BRAND.currency}48, sharing platters up to ${BRAND.currency}89.`,
      bestsellerLines,
    ],
    options: [{ label: 'See the full menu', act: 'scroll:#menu' }],
  },
  order: {
    match: /order|delivery|take ?away|pickup|checkout|cart|buy/i,
    replies: [
      'Ordering is easy 🛒',
      'Add dishes to your cart from the menu, then checkout — your order goes straight to us on WhatsApp to confirm. Pickup at Seksyen 7, Shah Alam.',
    ],
    options: [
      { label: 'Start my order', act: 'scroll:#menu' },
      { label: 'Open my cart', act: 'cart' },
    ],
  },
  reserve: {
    match: /book|reserv|table|seat|dine in|dinner|lunch/i,
    replies: ['Happy to host you! 🍽️', 'Pick a date, time & party size in the booking form and we’ll confirm.'],
    options: [{ label: 'Book a table', act: 'scroll:#reserve' }],
  },
  catering: {
    match: /cater|event|wedding|kenduri|corporate|party|function/i,
    replies: [
      'We cater! 🎉 Weddings, kenduri & corporate events — full Arabian spreads delivered and set up.',
      'Send us your date & guest count and we’ll build a package.',
    ],
    options: [
      { label: 'Enquire now', act: 'scroll:#reserve' },
      { label: '💬 WhatsApp us', act: 'whatsapp' },
    ],
  },
  location: {
    match: /where|location|address|map|find|direction|hour|open|close|time/i,
    replies: [
      `📍 ${BRAND.addressFull}`,
      `🕚 ${BRAND.hours.map((h) => `${h.day}: ${h.time}`).join(' · ')}\n☎ ${BRAND.phoneDisplay}`,
    ],
    options: [
      { label: 'Open in Maps', act: 'maps' },
      { label: 'See location section', act: 'scroll:#visit' },
    ],
  },
  halal: {
    match: /halal|pork|alcohol/i,
    replies: ['100% Halal ✅ — no pork, no alcohol. Everything is prepared the traditional halal way.'],
    options: DEFAULT_OPTIONS.slice(0, 3),
  },
  contact: {
    match: /contact|phone|call|whats ?app|number|human|staff/i,
    replies: [`You can reach us at ${BRAND.phoneDisplay}, or continue this chat on WhatsApp.`],
    options: [
      { label: '💬 Chat on WhatsApp', act: 'whatsapp' },
      { label: '📞 Call us', act: 'call' },
    ],
  },
  thanks: {
    match: /thank|shukran|great|nice|ok\b|okay/i,
    replies: ['Shukran! 😊 Anything else I can help with?'],
    options: DEFAULT_OPTIONS,
  },
}

function think(text) {
  for (const key of Object.keys(INTENTS)) {
    if (INTENTS[key].match.test(text)) return INTENTS[key]
  }
  return {
    replies: [
      "I'm not sure about that one 🤔 — but I can help with our menu, prices, ordering, table bookings, catering or directions.",
    ],
    options: DEFAULT_OPTIONS,
  }
}

let idc = 0
const uid = () => ++idc

export default function WhatsAppBot() {
  const { openCart } = useCart()
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([])
  const [options, setOptions] = useState([])
  const [typing, setTyping] = useState(false)
  const [input, setInput] = useState('')
  const [nudge, setNudge] = useState(false)
  const timers = useRef([])
  const bodyRef = useRef(null)
  const started = useRef(false)

  const clearTimers = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }

  const botSay = useCallback((replies, opts) => {
    setOptions([])
    setTyping(true)
    let delay = 450
    replies.forEach((text, idx) => {
      const t = setTimeout(() => {
        setMessages((m) => [...m, { id: uid(), from: 'bot', text }])
        if (idx === replies.length - 1) {
          setTyping(false)
          setOptions(opts || DEFAULT_OPTIONS)
        }
      }, delay)
      timers.current.push(t)
      delay += 550 + Math.min(text.length * 10, 800)
    })
  }, [])

  // greet once on first open
  useEffect(() => {
    if (open && !started.current) {
      started.current = true
      botSay(
        ['Assalamu alaikum! 👋 I’m the Arabesq assistant.', 'Ask me anything, or tap an option below.'],
        DEFAULT_OPTIONS
      )
    }
  }, [open, botSay])

  // autoscroll
  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, typing, options])

  // attention nudge
  useEffect(() => {
    const t = setTimeout(() => setNudge(true), 4500)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => () => clearTimers(), [])

  const runAct = (act) => {
    if (act === 'whatsapp') window.open(`https://wa.me/${BRAND.whatsapp}`, '_blank', 'noopener')
    else if (act === 'maps') window.open(BRAND.mapsLink, '_blank', 'noopener')
    else if (act === 'call') window.location.href = `tel:${BRAND.phoneTel}`
    else if (act === 'cart') {
      setOpen(false)
      openCart()
    } else if (act.startsWith('scroll:')) {
      const sel = act.split(':')[1]
      setOpen(false)
      setTimeout(() => document.querySelector(sel)?.scrollIntoView({ behavior: 'smooth' }), 280)
    }
  }

  const choose = (opt) => {
    setMessages((m) => [...m, { id: uid(), from: 'user', text: opt.label }])
    setOptions([])
    if (opt.act) {
      runAct(opt.act)
      const t = setTimeout(() => botSay(['Anything else I can help with? 😊'], DEFAULT_OPTIONS), 600)
      timers.current.push(t)
    } else if (opt.intent && INTENTS[opt.intent]) {
      const { replies, options: o } = INTENTS[opt.intent]
      const t = setTimeout(() => botSay(replies, o), 350)
      timers.current.push(t)
    }
  }

  const send = () => {
    const text = input.trim()
    if (!text) return
    setInput('')
    setMessages((m) => [...m, { id: uid(), from: 'user', text }])
    const { replies, options: o } = think(text)
    const t = setTimeout(() => botSay(replies, o), 350)
    timers.current.push(t)
  }

  const toggle = () => {
    setNudge(false)
    setOpen((v) => {
      if (v) clearTimers()
      return !v
    })
  }

  return (
    <>
      {/* Launcher */}
      <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-3">
        <AnimatePresence>
          {nudge && !open && (
            <motion.button
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={toggle}
              className="max-w-[220px] rounded-2xl rounded-br-sm bg-white px-4 py-2.5 text-left text-sm text-emerald-deep shadow-card"
            >
              <span className="font-600">Let’s chat</span> · ask about the menu, orders or bookings 🍽️
            </motion.button>
          )}
        </AnimatePresence>

        <motion.button
          onClick={toggle}
          whileTap={{ scale: 0.9 }}
          aria-label="Open Arabesq chat"
          className="relative grid h-16 w-16 place-items-center rounded-full text-white shadow-[0_10px_30px_-6px_rgba(37,211,102,0.6)]"
          style={{ background: 'linear-gradient(145deg,#25D366,#128C7E)' }}
        >
          {!open && <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-30" />}
          <AnimatePresence mode="wait">
            {open ? (
              <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                <X size={26} />
              </motion.span>
            ) : (
              <motion.span key="w" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
                <WAGlyph />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            className="fixed bottom-24 right-3 z-[60] flex h-[540px] max-h-[76vh] w-[calc(100vw-1.5rem)] max-w-[380px] flex-col overflow-hidden rounded-3xl border border-black/10 shadow-card sm:right-5"
            role="dialog"
            aria-label="Arabesq chat"
          >
            {/* header */}
            <div className="flex items-center gap-3 px-4 py-3 text-white" style={{ background: 'linear-gradient(145deg,#128C7E,#075E54)' }}>
              <div className="relative">
                <img src="images/logo.jpg" alt="" className="h-10 w-10 rounded-full border-2 border-white/30 object-cover" />
                <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#075E54] bg-[#25D366]" />
              </div>
              <div className="flex-1 leading-tight">
                <p className="font-600">Arabesq Assistant</p>
                <p className="text-xs text-white/75">Online · replies instantly</p>
              </div>
              <a
                href={`https://wa.me/${BRAND.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Continue on WhatsApp"
                title="Continue on WhatsApp"
                className="grid h-8 w-8 place-items-center rounded-full hover:bg-white/15"
              >
                <MessageCircle size={17} />
              </a>
              <button onClick={toggle} aria-label="Close chat" className="grid h-8 w-8 place-items-center rounded-full hover:bg-white/15">
                <X size={18} />
              </button>
            </div>

            {/* body */}
            <div
              ref={bodyRef}
              className="flex-1 space-y-2 overflow-y-auto px-3 py-4"
              style={{
                background:
                  '#ECE5DD url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'40\' height=\'40\'%3E%3Cpath d=\'M0 0h40v40H0z\' fill=\'%23ECE5DD\'/%3E%3Cpath d=\'M20 8l2 5 5 2-5 2-2 5-2-5-5-2 5-2z\' fill=\'%23000\' opacity=\'.025\'/%3E%3C/svg%3E")',
              }}
            >
              <AnimatePresence initial={false}>
                {messages.map((m) => (
                  <motion.div
                    key={m.id}
                    initial={{ opacity: 0, y: 10, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] whitespace-pre-line rounded-2xl px-3.5 py-2 text-sm shadow-sm ${
                        m.from === 'user' ? 'rounded-br-sm bg-[#DCF8C6] text-[#111]' : 'rounded-bl-sm bg-white text-gray-800'
                      }`}
                    >
                      {m.text}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {typing && (
                <div className="flex justify-start">
                  <div className="flex gap-1 rounded-2xl rounded-bl-sm bg-white px-3.5 py-3 shadow-sm">
                    {[0, 1, 2].map((d) => (
                      <span key={d} className="h-2 w-2 animate-bounce rounded-full bg-gray-400" style={{ animationDelay: `${d * 0.15}s` }} />
                    ))}
                  </div>
                </div>
              )}

              {/* quick replies */}
              {options.length > 0 && !typing && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {options.map((o) => (
                    <button
                      key={o.label}
                      onClick={() => choose(o)}
                      className="rounded-full border border-[#128C7E]/40 bg-white px-3.5 py-1.5 text-sm font-500 text-[#075E54] transition-colors hover:bg-[#128C7E] hover:text-white"
                    >
                      {o.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* input */}
            <form
              onSubmit={(e) => {
                e.preventDefault()
                send()
              }}
              className="flex items-center gap-2 border-t border-black/5 bg-[#F0F0F0] px-3 py-3"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a message…"
                aria-label="Type a message"
                className="min-w-0 flex-1 rounded-full border border-black/10 bg-white px-4 py-2.5 text-sm text-gray-800 outline-none placeholder:text-gray-400 focus:border-[#128C7E]"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-white transition-transform active:scale-90"
                style={{ background: 'linear-gradient(145deg,#25D366,#128C7E)' }}
              >
                <Send size={17} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
