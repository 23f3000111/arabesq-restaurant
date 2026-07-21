const ITEMS = [
  '100% Halal',
  'Charcoal Mashawi',
  'Freshly Baked Arabic Bread',
  'Authentic Arabian Spices',
  'Lamb Mandi',
  'Fresh Shawarma & Mezze',
  'Seksyen 7 · Shah Alam',
]

function Row() {
  return (
    <div className="flex shrink-0 items-center gap-10 px-5">
      {ITEMS.map((t) => (
        <span key={t} className="flex items-center gap-10">
          <span className="font-display text-base font-600 uppercase tracking-[0.25em] text-emerald-deep/90">
            {t}
          </span>
          <svg width="14" height="14" viewBox="0 0 14 14" className="text-emerald-deep/60">
            <path d="M7 0l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="currentColor" />
          </svg>
        </span>
      ))}
    </div>
  )
}

export default function Marquee() {
  return (
    <div className="relative overflow-hidden bg-gold-grad py-3.5">
      <div className="flex w-max animate-[marquee_28s_linear_infinite]">
        <Row />
        <Row />
      </div>
      <style>{`@keyframes marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}`}</style>
    </div>
  )
}
