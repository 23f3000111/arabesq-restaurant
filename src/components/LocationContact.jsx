import { motion } from 'framer-motion'
import { MapPin, Phone, Clock, Facebook, Instagram, MessageCircle, Navigation } from 'lucide-react'
import SectionTitle from './ui/SectionTitle.jsx'
import { BRAND } from '../data/info.js'

export default function LocationContact() {
  return (
    <section id="visit" className="relative py-20 sm:py-28">
      <div className="max-site container-px">
        <SectionTitle kicker="Come say salaam" title="Find Us in Shah Alam" blurb="Dine in at Seksyen 7, Shah Alam, or order in — we’re open late, every day." />

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.15fr]">
          {/* details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="space-y-5"
          >
            <InfoRow Icon={MapPin} title="Address">
              <p className="text-cream/75">{BRAND.addressLine1}</p>
              <p className="text-cream/75">{BRAND.addressLine2}</p>
              <p className="text-cream/75">{BRAND.addressLine3}</p>
              <a href={BRAND.mapsLink} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1.5 text-sm font-600 text-gold hover:text-gold-light">
                <Navigation size={14} /> Get directions
              </a>
            </InfoRow>

            <InfoRow Icon={Phone} title="Call / WhatsApp">
              <a href={`tel:${BRAND.phoneTel}`} className="text-cream/75 hover:text-gold">
                {BRAND.phoneDisplay}
              </a>
            </InfoRow>

            <InfoRow Icon={Clock} title="Opening Hours">
              {BRAND.hours.map((h) => (
                <p key={h.day} className="flex justify-between gap-4 text-cream/75">
                  <span>{h.day}</span>
                  <span className="text-cream">{h.time}</span>
                </p>
              ))}
              <p className="mt-2 text-sm text-gold">{BRAND.setLunch}</p>
            </InfoRow>

            <div className="flex flex-wrap gap-3 pt-2">
              <a href={`https://wa.me/${BRAND.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn-gold">
                <MessageCircle size={16} /> WhatsApp Us
              </a>
              <a href={BRAND.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="grid h-12 w-12 place-items-center rounded-full border border-gold/30 text-cream transition-colors hover:bg-gold/10 hover:text-gold">
                <Facebook size={20} />
              </a>
              <a href={BRAND.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid h-12 w-12 place-items-center rounded-full border border-gold/30 text-cream transition-colors hover:bg-gold/10 hover:text-gold">
                <Instagram size={20} />
              </a>
            </div>
          </motion.div>

          {/* map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="overflow-hidden rounded-[2rem] border border-gold/25 shadow-card"
          >
            <iframe
              src={BRAND.mapsEmbed}
              title="Arabesq Restaurant location on Google Maps"
              className="h-[300px] w-full sm:h-[460px]"
              style={{ border: 0, filter: 'saturate(1.1)' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function InfoRow({ Icon, title, children }) {
  return (
    <div className="flex gap-4 rounded-2xl border border-gold/15 bg-emerald/30 p-5">
      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gold/15 text-gold">
        <Icon size={20} />
      </div>
      <div className="flex-1">
        <h3 className="mb-1 font-display text-lg font-700 text-cream">{title}</h3>
        {children}
      </div>
    </div>
  )
}
