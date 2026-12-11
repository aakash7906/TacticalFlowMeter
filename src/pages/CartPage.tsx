import { useState } from 'react'
import {
  ArrowLeft,
  CheckCircle2,
  Lock,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from 'lucide-react'
import { formatCurrency, type CartItem } from '@/data/catalog'

interface CartScreenProps {
  items: CartItem[]
  onBack: () => void
  onUpdateQty: (id: string, delta: number) => void
  onRemoveItem: (id: string) => void
  onBrowseCatalog: () => void
  onCompleteOrder: (paymentMethod: string, poNumber: string) => void
}

export function CartScreen({
  items,
  onBack,
  onUpdateQty,
  onRemoveItem,
  onBrowseCatalog,
  onCompleteOrder,
}: CartScreenProps) {
  const [promoCode, setPromoCode] = useState('FREESHIP')
  const [promoApplied, setPromoApplied] = useState(true)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState('Net-30 Terms')
  const [poNumber, setPoNumber] = useState('PO-APEX-2026-441')
  const [orderPlacedId, setOrderPlacedId] = useState<string | null>(null)

  const totalCount = items.reduce((sum, item) => sum + item.qty, 0)
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0)
  const freeShipping = promoApplied || subtotal >= 2500 || items.length === 0
  const freightCost = freeShipping ? 0 : 145
  const discount = promoApplied && promoCode.toUpperCase() === 'TFM10' ? subtotal * 0.1 : 0
  const finalTotal = Math.max(0, subtotal - discount + freightCost)

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const clean = promoCode.trim().toUpperCase()
    if (clean === 'FREESHIP' || clean === 'TFM10') {
      setPromoCode(clean)
      setPromoApplied(true)
    }
  }

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault()
    const generatedId = `PO-2026-${Math.floor(8900 + Math.random() * 999)}`
    onCompleteOrder(paymentMethod, poNumber || generatedId)
    setCheckoutOpen(false)
    setOrderPlacedId(poNumber || generatedId)
  }

  return (
    <div className="min-h-screen w-full max-w-[480px] mx-auto bg-light-surface-container-low flex flex-col relative pb-24">
      {/* Top Sticky Lime Green Header */}
      <header className="bg-accent text-accent-foreground border-b border-border/60 px-3.5 sm:px-4 pt-4 pb-3 flex items-center justify-between gap-2 sticky top-0 z-30 shadow-sm">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back"
            className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-light-surface text-navy-deep hover:bg-light-surface-container transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft className="size-5" />
          </button>
          <h1 className="font-headline text-[17px] sm:text-[18px] leading-[24px] font-bold tracking-[-0.15px] text-navy-deep truncate">
            Your Cart ({totalCount})
          </h1>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-navy-deep text-on-navy-deep font-label text-[11px] font-semibold shrink-0">
          B2B Order
        </span>
      </header>

      <main className="flex-1 px-2.5 pt-4 flex flex-col gap-3.5">
        {orderPlacedId && (
          <div className="bg-brand-lime-tint border border-brand-lime rounded-2xl p-4 flex items-start gap-3">
            <CheckCircle2 className="size-5 text-brand-lime-dark shrink-0 mt-0.5" />
            <div className="flex-1">
              <h2 className="font-title text-[14px] font-bold text-on-brand-lime">
                Order Confirmed ({orderPlacedId})
              </h2>
              <p className="font-body text-[12px] text-light-on-surface-variant mt-0.5">
                NIST calibration certs &amp; tracking have been queued in your Profile Order History.
              </p>
            </div>
          </div>
        )}

        {items.length === 0 ? (
          <div className="bg-light-surface rounded-2xl border border-light-outline-variant p-6 text-center flex flex-col items-center gap-3 mt-4">
            <ShoppingBag className="size-9 text-light-outline" />
            <div className="space-y-1">
              <h2 className="font-title text-[15px] font-semibold text-light-on-surface">
                Your B2B Cart is Empty
              </h2>
              <p className="font-body text-[13px] text-light-on-surface-variant">
                Add stocked meters from the catalog or configure a custom unit.
              </p>
            </div>
            <button
              type="button"
              onClick={onBrowseCatalog}
              className="px-5 py-2.5 rounded-full bg-navy-deep text-on-navy-deep font-label text-[13px] font-semibold cursor-pointer"
            >
              Browse Flow Meters
            </button>
          </div>
        ) : (
          <>
            {/* Cart Items */}
            <div className="flex flex-col gap-3">
              {items.map((item) => (
                <article
                  key={item.id}
                  className="bg-light-surface rounded-2xl border border-light-outline-variant p-3.5 flex items-center gap-3 shadow-2xs"
                >
                  <div className="w-16 h-16 rounded-xl bg-light-surface-container-low p-1.5 flex items-center justify-center shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-contain mix-blend-multiply"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h2 className="font-title text-[14px] font-bold text-light-on-surface truncate">
                      {item.name}
                    </h2>
                    <div className="flex items-center gap-2 font-mono text-[11px] text-light-on-surface-variant mt-0.5">
                      <span className="truncate">{item.subtitle}</span>
                      <span>•</span>
                      <span>Qty: {item.qty}</span>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <span className="font-display text-[15px] font-extrabold text-light-on-surface tabular-nums">
                        {formatCurrency(item.price * item.qty)}
                      </span>
                      <div className="flex items-center gap-1 rounded-full border border-light-outline-variant bg-light-surface-container-low px-1.5 py-0.5">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="w-5 h-5 rounded-full flex items-center justify-center text-navy-deep hover:bg-light-surface cursor-pointer"
                        >
                          <Minus className="size-3" />
                        </button>
                        <span className="font-mono text-[11px] font-semibold px-1 tabular-nums">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="w-5 h-5 rounded-full flex items-center justify-center text-navy-deep hover:bg-light-surface cursor-pointer"
                        >
                          <Plus className="size-3" />
                        </button>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onRemoveItem(item.id)}
                    aria-label={`Remove ${item.name}`}
                    className="p-1.5 text-light-error hover:bg-light-error-container/50 rounded-lg transition-colors cursor-pointer self-center"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </article>
              ))}
            </div>

            {/* Promo Code Card */}
            <section className="bg-light-surface rounded-2xl border border-light-outline-variant p-4 flex flex-col gap-2 shadow-2xs">
              <span className="font-title text-[13px] font-semibold text-light-on-surface">
                Promo Code
              </span>
              <form onSubmit={handlePromoSubmit} className="flex items-center gap-2">
                <input
                  type="text"
                  value={promoApplied ? `${promoCode} Applied` : promoCode}
                  onChange={(e) => {
                    setPromoApplied(false)
                    setPromoCode(e.target.value)
                  }}
                  aria-label="Promo Code"
                  placeholder="Enter FREESHIP or TFM10"
                  className="flex-1 rounded-xl border border-light-outline-variant bg-brand-lime-tint px-3 py-2 font-mono text-[12px] font-medium text-light-on-surface outline-none focus:border-navy-action"
                />
                {promoApplied ? (
                  <button
                    type="button"
                    onClick={() => setPromoApplied(false)}
                    className="shrink-0 inline-flex items-center gap-1 rounded-full bg-brand-lime-soft px-3 py-2 font-label text-[12px] font-bold text-brand-lime-dark cursor-pointer"
                  >
                    <CheckCircle2 className="size-3.5" />
                    <span>Active</span>
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="shrink-0 rounded-full bg-navy-deep px-3.5 py-2 font-label text-[12px] font-bold text-on-navy-deep cursor-pointer"
                  >
                    Apply
                  </button>
                )}
              </form>
            </section>

            {/* Free Ground Shipping Banner */}
            {freeShipping && (
              <div className="bg-brand-lime rounded-full py-2.5 px-4 text-on-brand-lime font-label text-[12px] font-extrabold tracking-[0.25px] flex items-center justify-center gap-2 shadow-2xs uppercase">
                <Truck className="size-4" />
                <span>FREE GROUND SHIPPING!</span>
              </div>
            )}

            {/* Order Summary & Checkout Card */}
            <section className="bg-light-surface rounded-2xl border border-light-outline-variant p-4 flex flex-col gap-3 shadow-2xs">
              <div className="flex items-center justify-between text-[13px]">
                <span className="font-body text-light-on-surface-variant">Ground Freight</span>
                <span className="font-mono font-semibold text-brand-lime-dark tabular-nums">
                  {formatCurrency(freightCost)}
                </span>
              </div>

              {discount > 0 && (
                <div className="flex items-center justify-between text-[13px]">
                  <span className="font-body text-light-on-surface-variant">Promo (TFM10)</span>
                  <span className="font-mono font-semibold text-brand-lime-dark tabular-nums">
                    -{formatCurrency(discount)}
                  </span>
                </div>
              )}

              <div className="flex items-center justify-between pt-1">
                <span className="font-headline text-[16px] font-bold text-light-on-surface">
                  Subtotal
                </span>
                <span className="font-display text-[20px] font-extrabold text-light-on-surface tabular-nums">
                  {formatCurrency(finalTotal)}
                </span>
              </div>

              <p className="font-body text-[11px] leading-[16px] text-light-on-surface-variant">
                Supports Credit Card, Apple Pay, PayPal, and Wire Transfer / Net-30 Terms for
                verified B2B accounts.
              </p>

              <button
                type="button"
                onClick={() => setCheckoutOpen(true)}
                className="w-full py-3.5 rounded-xl bg-navy-deep hover:bg-navy-action text-on-navy-deep font-label text-[13px] font-bold tracking-[0.35px] uppercase flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Lock className="size-4" />
                <span>PROCEED TO CHECKOUT</span>
              </button>
            </section>
          </>
        )}
      </main>

      {/* B2B Checkout Modal */}
      {checkoutOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="B2B Checkout"
          className="fixed inset-0 z-50 bg-navy-deep/75 flex items-end sm:items-center justify-center p-3"
          onClick={() => setCheckoutOpen(false)}
        >
          <form
            onSubmit={handleConfirmOrder}
            onClick={(e) => e.stopPropagation()}
            className="bg-light-surface rounded-2xl w-full max-w-[350px] p-4 flex flex-col gap-3.5 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-[16px] font-bold text-light-on-surface">
                B2B Express Checkout
              </h2>
              <button
                type="button"
                onClick={() => setCheckoutOpen(false)}
                aria-label="Close checkout"
                className="w-7 h-7 rounded-full bg-light-surface-container flex items-center justify-center cursor-pointer"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="po-input"
                className="font-label text-[12px] font-semibold text-light-on-surface-variant"
              >
                Purchase Order (PO) Number
              </label>
              <input
                id="po-input"
                type="text"
                value={poNumber}
                onChange={(e) => setPoNumber(e.target.value)}
                className="rounded-xl border border-light-outline-variant bg-light-surface-container-low px-3 py-2 font-mono text-[12px] outline-none focus:border-navy-action"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] font-semibold text-light-on-surface-variant">
                Payment Method
              </span>
              <div className="grid grid-cols-2 gap-2">
                {['Net-30 Terms', 'Wire Transfer', 'Corporate Card', 'Apple Pay'].map((method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setPaymentMethod(method)}
                    className={`py-2 px-2.5 rounded-xl border font-label text-[12px] font-semibold cursor-pointer ${
                      paymentMethod === method
                        ? 'border-navy-action bg-navy-tint text-navy-action'
                        : 'border-light-outline-variant text-light-on-surface'
                    }`}
                  >
                    {method}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-light-surface-container-low px-3 py-2.5 flex items-center justify-between">
              <span className="font-body text-[12px] text-light-on-surface-variant">Order Total</span>
              <span className="font-display text-[17px] font-extrabold text-light-on-surface tabular-nums">
                {formatCurrency(finalTotal)}
              </span>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-brand-lime text-on-brand-lime font-label text-[14px] font-extrabold cursor-pointer hover:brightness-95"
            >
              Submit B2B Order
            </button>
          </form>
        </div>
      )}
    </div>
  )
}
