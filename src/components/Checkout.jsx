import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Store, Bike, MessageCircle, PartyPopper } from 'lucide-react'
import { useCart, buildOrderWhatsAppUrl } from '../context/CartContext.jsx'
import { BRAND } from '../data/info.js'

const EMPTY = { name: '', phone: '', mode: 'pickup', address: '', notes: '' }

export default function Checkout() {
  const { lines, subtotal, isCheckoutOpen, closeCheckout, clear } = useCart()
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(false)

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const validate = () => {
    const errs = {}
    if (!form.name.trim()) errs.name = 'Please add your name'
    if (!form.phone.trim()) errs.phone = 'Please add a phone number'
    if (form.mode === 'delivery' && !form.address.trim()) errs.address = 'Add a delivery address'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const placeOrder = () => {
    if (!validate()) return
    const url = buildOrderWhatsAppUrl({ lines, subtotal, details: form })
    window.open(url, '_blank', 'noopener')
    setDone(true)
  }

  const finish = () => {
    clear()
    setForm(EMPTY)
    setDone(false)
    closeCheckout()
  }

  return (
    <AnimatePresence>
      {isCheckoutOpen && (
        <div className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={done ? undefined : closeCheckout}
            className="absolute inset-0 bg-night/80 backdrop-blur-sm"
          />
          <motion.div
            initial={{ y: 60, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 60, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 280, damping: 30 }}
            className="relative z-10 max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl border border-gold/25 bg-teal p-6 shadow-card sm:rounded-3xl sm:p-8"
            role="dialog"
            aria-label="Checkout"
          >
            {!done ? (
              <>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="eyebrow">Almost there</p>
                    <h2 className="font-display text-2xl font-700 text-cream">Checkout</h2>
                  </div>
                  <button onClick={closeCheckout} aria-label="Close" className="grid h-9 w-9 place-items-center rounded-full border border-gold/30 text-cream hover:bg-gold/10">
                    <X size={18} />
                  </button>
                </div>

                {/* fulfilment toggle */}
                <div className="mt-6 grid grid-cols-2 gap-3">
                  {[
                    { id: 'pickup', label: 'Pickup', Icon: Store, hint: 'Seksyen 7, Shah Alam' },
                    { id: 'delivery', label: 'Delivery', Icon: Bike, hint: 'To your door' },
                  ].map(({ id, label, Icon, hint }) => (
                    <button
                      key={id}
                      onClick={() => setForm((f) => ({ ...f, mode: id }))}
                      className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition-colors ${
                        form.mode === id ? 'border-gold bg-gold/10' : 'border-cream/15 hover:border-gold/40'
                      }`}
                    >
                      <Icon className={form.mode === id ? 'text-gold' : 'text-cream/60'} size={22} />
                      <span>
                        <span className="block font-600 text-cream">{label}</span>
                        <span className="block text-xs text-cream/55">{hint}</span>
                      </span>
                    </button>
                  ))}
                </div>

                {/* fields */}
                <div className="mt-5 space-y-4">
                  <Field label="Name" error={errors.name}>
                    <input value={form.name} onChange={set('name')} placeholder="Your name" className="ar-input" />
                  </Field>
                  <Field label="Phone" error={errors.phone}>
                    <input value={form.phone} onChange={set('phone')} placeholder="+60 1X-XXX XXXX" className="ar-input" inputMode="tel" />
                  </Field>
                  <AnimatePresence>
                    {form.mode === 'delivery' && (
                      <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
                        <Field label="Delivery address" error={errors.address}>
                          <input value={form.address} onChange={set('address')} placeholder="Street, unit, area" className="ar-input" />
                        </Field>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <Field label="Notes (optional)">
                    <textarea value={form.notes} onChange={set('notes')} rows={2} placeholder="Spice level, allergies, no onions…" className="ar-input resize-none" />
                  </Field>
                </div>

                <div className="mt-6 flex items-center justify-between rounded-2xl border border-gold/15 bg-emerald/40 px-4 py-3">
                  <span className="text-sm uppercase tracking-wider text-cream/60">Total</span>
                  <span className="font-display text-2xl font-800 text-gold-grad">
                    {BRAND.currency}
                    {subtotal.toFixed(2)}
                  </span>
                </div>

                <button onClick={placeOrder} className="btn-crimson mt-5 w-full">
                  <MessageCircle size={17} /> Place Order via WhatsApp
                </button>
                <p className="mt-3 text-center text-xs text-cream/50">
                  Your order summary opens in WhatsApp to {BRAND.phoneDisplay}. We confirm timing & payment there.
                </p>
              </>
            ) : (
              <div className="py-6 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 16 }}
                  className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-gold-grad text-emerald-deep"
                >
                  <PartyPopper size={36} />
                </motion.div>
                <h2 className="mt-5 font-display text-2xl font-700 text-cream">Order on its way to us!</h2>
                <p className="mx-auto mt-2 max-w-sm text-sm text-cream/65">
                  We’ve opened WhatsApp with your order details. Send the message and we’ll confirm your{' '}
                  {form.mode} right away. Shukran for choosing Arabesq!
                </p>
                <button onClick={finish} className="btn-gold mt-6">
                  Done
                </button>
              </div>
            )}
          </motion.div>

          <style>{`
            .ar-input{width:100%;border-radius:0.9rem;border:1px solid rgba(245,236,215,0.15);background:rgba(6,18,15,0.6);padding:0.7rem 0.9rem;color:#f5ecd7;font-size:0.95rem;outline:none;transition:border-color .2s}
            .ar-input::placeholder{color:rgba(245,236,215,0.35)}
            .ar-input:focus{border-color:#C79A3E}
          `}</style>
        </div>
      )}
    </AnimatePresence>
  )
}

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-600 uppercase tracking-wider text-cream/60">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-crimson-light">{error}</span>}
    </label>
  )
}
