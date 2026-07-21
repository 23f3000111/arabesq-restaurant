import { createContext, useContext, useEffect, useMemo, useReducer, useState, useCallback } from 'react'
import { BRAND } from '../data/info.js'

const CartContext = createContext(null)
const STORAGE_KEY = 'khanbaba.cart.v1'

function keyFor(id, variant) {
  return variant ? `${id}::${variant}` : id
}

function reducer(state, action) {
  switch (action.type) {
    case 'add': {
      const { item, variant } = action
      const price = variant ? variant.price : item.price
      const key = keyFor(item.id, variant?.label)
      const existing = state.find((l) => l.key === key)
      if (existing) {
        return state.map((l) => (l.key === key ? { ...l, qty: l.qty + 1 } : l))
      }
      return [
        ...state,
        { key, id: item.id, name: item.name, variant: variant?.label || null, price, qty: 1 },
      ]
    }
    case 'inc':
      return state.map((l) => (l.key === action.key ? { ...l, qty: l.qty + 1 } : l))
    case 'dec':
      return state
        .map((l) => (l.key === action.key ? { ...l, qty: l.qty - 1 } : l))
        .filter((l) => l.qty > 0)
    case 'remove':
      return state.filter((l) => l.key !== action.key)
    case 'clear':
      return []
    case 'hydrate':
      return action.lines
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [lines, dispatch] = useReducer(reducer, [])
  const [isCartOpen, setCartOpen] = useState(false)
  const [isCheckoutOpen, setCheckoutOpen] = useState(false)
  const [hydrated, setHydrated] = useState(false)

  // Load from localStorage once.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) dispatch({ type: 'hydrate', lines: JSON.parse(raw) })
    } catch {
      /* ignore */
    }
    setHydrated(true)
  }, [])

  // Persist.
  useEffect(() => {
    if (!hydrated) return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines))
    } catch {
      /* ignore */
    }
  }, [lines, hydrated])

  const count = useMemo(() => lines.reduce((n, l) => n + l.qty, 0), [lines])
  const subtotal = useMemo(() => lines.reduce((s, l) => s + l.price * l.qty, 0), [lines])

  const add = useCallback((item, variant) => {
    dispatch({ type: 'add', item, variant })
    setCartOpen(true)
  }, [])

  const value = {
    lines,
    count,
    subtotal,
    isCartOpen,
    isCheckoutOpen,
    add,
    inc: (key) => dispatch({ type: 'inc', key }),
    dec: (key) => dispatch({ type: 'dec', key }),
    remove: (key) => dispatch({ type: 'remove', key }),
    clear: () => dispatch({ type: 'clear' }),
    openCart: () => setCartOpen(true),
    closeCart: () => setCartOpen(false),
    openCheckout: () => {
      setCartOpen(false)
      setCheckoutOpen(true)
    },
    closeCheckout: () => setCheckoutOpen(false),
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}

// Build the WhatsApp order message and return a wa.me URL.
export function buildOrderWhatsAppUrl({ lines, subtotal, details }) {
  const { currency, whatsapp } = BRAND
  const lineText = lines
    .map((l) => `• ${l.qty}× ${l.name}${l.variant ? ` (${l.variant})` : ''} — ${currency}${(l.price * l.qty).toFixed(2)}`)
    .join('\n')

  const fulfilment =
    details.mode === 'delivery'
      ? `Delivery to: ${details.address || '(address to confirm)'}`
      : 'Pickup at Glo Damansara, TTDI'

  const msg = [
    `*New order — ${BRAND.name}*`,
    '',
    lineText,
    '',
    `*Total: ${currency}${subtotal.toFixed(2)}*`,
    '',
    `Name: ${details.name}`,
    `Phone: ${details.phone}`,
    fulfilment,
    details.notes ? `Notes: ${details.notes}` : null,
    '',
    'Sent from the Khan Baba website 🍽️',
  ]
    .filter((x) => x !== null)
    .join('\n')

  return `https://wa.me/${whatsapp}?text=${encodeURIComponent(msg)}`
}
