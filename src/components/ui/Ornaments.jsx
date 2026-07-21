// Shared gold ornamental SVGs — the arabesque 8-point-star signature motif.

export function OrnamentDivider({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-4 text-gold ${className}`} aria-hidden="true">
      <span className="h-px w-16 bg-gradient-to-r from-transparent to-gold/60 sm:w-28" />
      <svg width="46" height="22" viewBox="0 0 46 22" fill="none">
        <path d="M23 1l6 10-6 10-6-10z" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="23" cy="11" r="2.6" fill="currentColor" />
        <path d="M8 11h7M31 11h7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="3" cy="11" r="2" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="43" cy="11" r="2" stroke="currentColor" strokeWidth="1.2" />
      </svg>
      <span className="h-px w-16 bg-gradient-to-l from-transparent to-gold/60 sm:w-28" />
    </div>
  )
}

// Pointed arch outline — used as a frame around imagery / the loader.
export function ArchOutline({ className = '', strokeWidth = 1.5 }) {
  return (
    <svg
      className={className}
      viewBox="0 0 200 280"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M4 276V96C4 52 44 14 100 14s96 38 96 82v180"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}

// A clip-path-able pointed arch shape (top rounds to a point).
export function archClipStyle() {
  return {
    // approximated cusped arch using border-radius on top corners + pointed top via mask
    borderTopLeftRadius: '48% 30%',
    borderTopRightRadius: '48% 30%',
  }
}

export function CornerFlourish({ className = '' }) {
  return (
    <svg className={className} width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path
        d="M2 2c0 18 10 30 30 30M2 2c18 0 30 10 30 30M2 12c0 12 8 20 20 20M12 2c12 0 20 8 20 20"
        stroke="currentColor"
        strokeWidth="1.1"
        opacity="0.8"
      />
      <circle cx="32" cy="32" r="2.4" fill="currentColor" />
    </svg>
  )
}

// Arabesque 8-pointed star mark drawn in gold (used in loader / bot avatar / footer).
export function ARMark({ className = '', size = 40 }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M32 3l27 15.5v27L32 61 5 45.5v-27z" stroke="currentColor" strokeWidth="2" />
      <path d="M32 12l19 11v18L32 52 13 41V23z" stroke="currentColor" strokeWidth="1" opacity="0.5" />
      <g fill="currentColor">
        <path d="M32 4 L39 18 L54 18 L44 30 L50 46 L32 38 L14 46 L20 30 L10 18 L25 18 Z" />
        <rect x="24" y="24" width="16" height="16" transform="rotate(45 32 32)" />
      </g>
    </svg>
  )
}
