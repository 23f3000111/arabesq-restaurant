import { Facebook, Instagram, MessageCircle, MapPin, Phone } from 'lucide-react'
import { OrnamentDivider } from './ui/Ornaments.jsx'
import { BRAND } from '../data/info.js'

const NAV = [
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Reserve', href: '#reserve' },
  { label: 'Visit', href: '#visit' },
]

const scrollTo = (sel) => document.querySelector(sel)?.scrollIntoView({ behavior: 'smooth' })

export default function Footer() {
  return (
    <footer className="relative border-t border-gold/15 bg-night pt-16">
      <div className="max-site container-px">
        <OrnamentDivider />

        <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3">
              <img src="/images/logo.jpg" alt="Khan Baba logo" className="h-12 w-12 rounded-full border border-gold/40 object-cover" />
              <span className="leading-none">
                <span className="block font-display text-lg font-700 tracking-[0.2em] text-gold-grad">KHAN BABA</span>
                <span className="block text-[0.55rem] uppercase tracking-[0.4em] text-cream/60">Pakistani Cuisine</span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/60">
              100% original Pakistani cuisine in the heart of Kuala Lumpur — charcoal BBQ, slow-cooked
              curries & freshly baked breads.
            </p>
          </div>

          {/* explore */}
          <div>
            <h4 className="font-display text-sm font-700 uppercase tracking-widest text-gold">Explore</h4>
            <ul className="mt-4 space-y-2.5">
              {NAV.map((l) => (
                <li key={l.href}>
                  <button onClick={() => scrollTo(l.href)} className="text-sm text-cream/65 transition-colors hover:text-gold">
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* visit */}
          <div>
            <h4 className="font-display text-sm font-700 uppercase tracking-widest text-gold">Visit</h4>
            <ul className="mt-4 space-y-3 text-sm text-cream/65">
              <li className="flex gap-2.5">
                <MapPin size={16} className="mt-0.5 shrink-0 text-gold/70" />
                <span>{BRAND.addressLine1}, {BRAND.addressLine2}, {BRAND.addressLine3}</span>
              </li>
              <li className="flex gap-2.5">
                <Phone size={16} className="mt-0.5 shrink-0 text-gold/70" />
                <a href={`tel:${BRAND.phoneTel}`} className="hover:text-gold">{BRAND.phoneDisplay}</a>
              </li>
            </ul>
          </div>

          {/* connect */}
          <div>
            <h4 className="font-display text-sm font-700 uppercase tracking-widest text-gold">Connect</h4>
            <div className="mt-4 flex gap-3">
              <a href={`https://wa.me/${BRAND.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="grid h-10 w-10 place-items-center rounded-full border border-gold/30 text-cream hover:bg-gold/10 hover:text-gold">
                <MessageCircle size={18} />
              </a>
              <a href={BRAND.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="grid h-10 w-10 place-items-center rounded-full border border-gold/30 text-cream hover:bg-gold/10 hover:text-gold">
                <Facebook size={18} />
              </a>
              <a href={BRAND.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid h-10 w-10 place-items-center rounded-full border border-gold/30 text-cream hover:bg-gold/10 hover:text-gold">
                <Instagram size={18} />
              </a>
            </div>
            <button onClick={() => scrollTo('#menu')} className="btn-gold mt-6">
              Order Online
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-gold/10 py-6 text-xs text-cream/45 sm:flex-row">
          <p>© {new Date().getFullYear()} Khan Baba Pakistani Cuisine. All rights reserved.</p>
          <p>Crafted with care · Halal · Kuala Lumpur, Malaysia</p>
        </div>
      </div>
    </footer>
  )
}
