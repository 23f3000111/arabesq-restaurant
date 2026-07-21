import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CalendarCheck, Check } from 'lucide-react'
import SectionTitle from './ui/SectionTitle.jsx'
import { BRAND } from '../data/info.js'

const EMPTY = { name: '', phone: '', date: '', time: '19:00', guests: '2', notes: '' }

export default function Reservation() {
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    const errs = {}
    if (!form.name.trim()) errs.name = 'Required'
    if (!form.phone.trim()) errs.phone = 'Required'
    if (!form.date) errs.date = 'Pick a date'
    setErrors(errs)
    if (Object.keys(errs).length) return

    const msg = [
      `*Table reservation — ${BRAND.name}*`,
      '',
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Date: ${form.date}`,
      `Time: ${form.time}`,
      `Guests: ${form.guests}`,
      form.notes ? `Notes: ${form.notes}` : null,
      '',
      'Sent from the Khan Baba website 🍽️',
    ]
      .filter(Boolean)
      .join('\n')

    window.open(`https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener')
    setSent(true)
    setTimeout(() => setSent(false), 5000)
  }

  return (
    <section id="reserve" className="relative py-20 sm:py-28">
      <div className="max-site container-px">
        <div className="overflow-hidden rounded-[2rem] border border-gold/25 shadow-card lg:grid lg:grid-cols-2">
          {/* image side */}
          <div className="relative hidden lg:block">
            <img src="/images/514267236_745822095079631_71514189020198704_n.jpg" alt="Guests celebrating together in Arabesq's dining room" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-teal/40 to-teal/95" />
            <div className="absolute bottom-0 p-10">
              <p className="font-script text-2xl italic text-gold">an evening to remember</p>
              <p className="mt-2 max-w-xs font-display text-2xl font-700 text-cream">
                Reserve your table and let us host you.
              </p>
            </div>
          </div>

          {/* form side */}
          <div className="bg-emerald-grad p-8 sm:p-10">
            <SectionTitle align="left" kicker="Book a table" title="Reserve Your Spot" />

            <form onSubmit={submit} className="mt-7 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <RField label="Name" error={errors.name}>
                  <input value={form.name} onChange={set('name')} placeholder="Your name" className="r-input" />
                </RField>
                <RField label="Phone" error={errors.phone}>
                  <input value={form.phone} onChange={set('phone')} placeholder="+60 1X-XXX XXXX" inputMode="tel" className="r-input" />
                </RField>
                <RField label="Date" error={errors.date}>
                  <input type="date" value={form.date} onChange={set('date')} className="r-input" />
                </RField>
                <RField label="Time">
                  <input type="time" value={form.time} onChange={set('time')} className="r-input" />
                </RField>
              </div>
              <RField label="Guests">
                <select value={form.guests} onChange={set('guests')} className="r-input">
                  {['1', '2', '3', '4', '5', '6', '7', '8', '8+'].map((g) => (
                    <option key={g} value={g}>
                      {g} {g === '1' ? 'guest' : 'guests'}
                    </option>
                  ))}
                </select>
              </RField>
              <RField label="Special requests (optional)">
                <textarea value={form.notes} onChange={set('notes')} rows={2} placeholder="High chair, celebration, seating preference…" className="r-input resize-none" />
              </RField>

              <button type="submit" className="btn-gold w-full">
                <CalendarCheck size={17} /> Confirm on WhatsApp
              </button>
            </form>

            <AnimatePresence>
              {sent && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 flex items-center gap-2 rounded-xl border border-gold/30 bg-gold/10 px-4 py-3 text-sm text-cream"
                >
                  <Check size={16} className="text-gold" /> We’ve opened WhatsApp with your request — send it and we’ll confirm shortly.
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <style>{`
        .r-input{width:100%;border-radius:0.9rem;border:1px solid rgba(245,236,215,0.15);background:rgba(6,18,15,0.55);padding:0.7rem 0.9rem;color:#f5ecd7;font-size:0.95rem;outline:none;transition:border-color .2s}
        .r-input::placeholder{color:rgba(245,236,215,0.35)}
        .r-input:focus{border-color:#d4af37}
        .r-input option{background:#0a2622}
      `}</style>
    </section>
  )
}

function RField({ label, error, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-600 uppercase tracking-wider text-cream/60">
        {label} {error && <span className="text-crimson-light">· {error}</span>}
      </span>
      {children}
    </label>
  )
}
