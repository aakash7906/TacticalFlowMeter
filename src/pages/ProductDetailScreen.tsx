import { useState } from 'react'
import {
  ArrowLeft,
  Check,
  Download,
  FileText,
  Heart,
  Minus,
  Plus,
  ShoppingCart,
  Star,
  X,
  ZoomIn,
} from 'lucide-react'
import { formatCurrency, type Product } from '@/data/catalog'
import { cn } from '@/lib/utils'

interface ProductDetailScreenProps {
  product: Product
  isSaved: boolean
  onBack: () => void
  onToggleSave: (productId: string) => void
  onAddToCart: (product: Product, qty: number) => void
}

type DetailTab = 'specs' | 'manuals' | 'reviews'

export function ProductDetailScreen({
  product,
  isSaved,
  onBack,
  onToggleSave,
  onAddToCart,
}: ProductDetailScreenProps) {
  const [qty, setQty] = useState(1)
  const [activeTab, setActiveTab] = useState<DetailTab>('specs')
  const [zoomOpen, setZoomOpen] = useState(false)
  const [addedFeedback, setAddedFeedback] = useState(false)
  const [downloadedFile, setDownloadedFile] = useState<string | null>(null)

  const handleAdd = () => {
    onAddToCart(product, qty)
    setAddedFeedback(true)
    window.setTimeout(() => setAddedFeedback(false), 1400)
  }

  const handleDownload = (fileName: string) => {
    setDownloadedFile(fileName)
    window.setTimeout(() => {
      setDownloadedFile((curr) => (curr === fileName ? null : curr))
    }, 1800)
  }

  return (
    <div className="min-h-screen w-full max-w-[480px] mx-auto bg-light-surface-container-low flex flex-col relative pb-24">
      {/* Top Lime Green Header */}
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
            Meter Details
          </h1>
        </div>
        <button
          type="button"
          onClick={() => onToggleSave(product.id)}
          aria-label={isSaved ? 'Remove from saved' : 'Save meter'}
          className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface text-navy-deep hover:bg-light-surface-container transition-colors cursor-pointer shrink-0"
        >
          <Heart
            className={cn('size-5', isSaved && 'text-light-error')}
            fill={isSaved ? 'currentColor' : 'none'}
          />
        </button>
      </header>

      <main className="flex-1 px-2.5 pt-4 flex flex-col gap-4">
        {/* Product Hero Card */}
        <section className="bg-light-surface rounded-2xl border border-light-outline-variant p-4 relative flex flex-col items-center justify-center shadow-2xs">
          <div className="w-52 h-52 my-2 flex items-center justify-center">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-contain mix-blend-multiply"
            />
          </div>
          <button
            type="button"
            onClick={() => setZoomOpen(true)}
            aria-label="Zoom product image"
            className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-light-surface border border-light-outline-variant shadow-sm flex items-center justify-center text-navy-deep hover:bg-light-surface-container cursor-pointer"
          >
            <ZoomIn className="size-4" />
          </button>
        </section>

        {/* Title & Rating */}
        <section className="flex flex-col gap-1.5">
          <h2 className="font-headline text-[20px] leading-[26px] font-bold tracking-[-0.25px] text-light-on-surface">
            {product.name}
          </h2>
          <div className="flex flex-col gap-1 font-body text-[12px] text-light-on-surface-variant">
            <div className="flex items-center gap-1.5">
              <Star className="size-4 text-brand-lime fill-brand-lime shrink-0" />
              <span className="font-semibold text-light-on-surface">{product.rating.toFixed(1)}</span>
              <span>({product.reviewCount} verified B2B reviews)</span>
            </div>
            <span className="text-[12px] font-medium text-brand-lime-dark">
              {product.leadTime}
            </span>
          </div>
        </section>

        {/* 3-Column Spec Chips */}
        <section className="grid grid-cols-3 gap-2">
          <div className="min-w-0 bg-light-surface rounded-xl border border-light-outline-variant p-2 sm:p-2.5 text-center flex flex-col gap-0.5">
            <span className="font-body text-[11px] text-light-on-surface-variant">Accuracy</span>
            <span className="font-mono text-[11px] sm:text-[12px] font-semibold text-navy-action truncate">
              {product.accuracy}
            </span>
          </div>
          <div className="min-w-0 bg-light-surface rounded-xl border border-light-outline-variant p-2 sm:p-2.5 text-center flex flex-col gap-0.5">
            <span className="font-body text-[11px] text-light-on-surface-variant">Flow/Size</span>
            <span className="font-mono text-[11px] sm:text-[12px] font-semibold text-navy-action truncate">
              {product.flowSize}
            </span>
          </div>
          <div className="min-w-0 bg-light-surface rounded-xl border border-light-outline-variant p-2 sm:p-2.5 text-center flex flex-col gap-0.5">
            <span className="font-body text-[11px] text-light-on-surface-variant">Certification</span>
            <span className="font-mono text-[11px] sm:text-[12px] font-semibold text-brand-lime-dark truncate">
              {product.certification}
            </span>
          </div>
        </section>

        {/* Unit Price & Add to Cart Card */}
        <section className="bg-light-surface rounded-2xl border border-light-outline-variant p-4 flex flex-col gap-3 shadow-2xs">
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="font-body text-[12px] text-light-on-surface-variant block">
                Unit Price (USD)
              </span>
              <span className="font-display text-[24px] leading-[30px] font-extrabold text-light-on-surface tabular-nums">
                {formatCurrency(product.price)}
              </span>
            </div>

            <div className="flex items-center gap-3 rounded-full border border-light-outline-variant bg-light-surface-container-low px-2.5 py-1.5">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-6 h-6 rounded-full flex items-center justify-center text-navy-deep hover:bg-light-surface cursor-pointer"
              >
                <Minus className="size-4" />
              </button>
              <span className="font-mono text-[14px] font-semibold min-w-4 text-center tabular-nums">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                aria-label="Increase quantity"
                className="w-6 h-6 rounded-full flex items-center justify-center text-navy-deep hover:bg-light-surface cursor-pointer"
              >
                <Plus className="size-4" />
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className="w-full py-3 rounded-xl bg-brand-lime hover:brightness-95 active:scale-[0.99] text-on-brand-lime font-label text-[14px] font-extrabold tracking-[0.25px] flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer"
          >
            {addedFeedback ? (
              <>
                <Check className="size-5" />
                <span>ADDED TO CART ({qty})</span>
              </>
            ) : (
              <>
                <ShoppingCart className="size-5" />
                <span>ADD TO CART</span>
              </>
            )}
          </button>
        </section>

        {/* Tabbed Specs / Manuals & CAD / Reviews */}
        <section className="bg-light-surface rounded-2xl border border-light-outline-variant overflow-hidden shadow-2xs">
          <div className="grid grid-cols-3 border-b border-light-outline-variant">
            {(
              [
                { id: 'specs', label: 'Specs' },
                { id: 'manuals', label: 'Manuals & CAD' },
                { id: 'reviews', label: 'Reviews' },
              ] as const
            ).map((tab) => {
              const active = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'py-3 font-label text-[12px] font-semibold transition-colors border-b-2 cursor-pointer',
                    active
                      ? 'border-navy-action text-navy-action'
                      : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface',
                  )}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>

          <div className="p-4">
            {activeTab === 'specs' && (
              <div className="flex flex-col gap-3">
                <div className="divide-y divide-light-outline-variant">
                  {product.specs.map((row) => (
                    <div
                      key={row.label}
                      className="py-2.5 first:pt-0 last:pb-0 flex items-center justify-between gap-2 text-[13px]"
                    >
                      <span className="font-body text-light-on-surface-variant">{row.label}</span>
                      <span className="font-label font-semibold text-light-on-surface text-right">
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => handleDownload(product.datasheetName)}
                  className="mt-1 w-full rounded-xl border border-light-outline-variant bg-light-surface-container-low px-3 py-2.5 flex items-center justify-between gap-2 hover:border-navy-action transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <FileText className="size-4 text-navy-action shrink-0" />
                    <span className="font-mono text-[12px] text-light-on-surface truncate">
                      {downloadedFile === product.datasheetName
                        ? 'Downloading datasheet...'
                        : product.datasheetName}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-light-on-surface-variant shrink-0">
                    {product.datasheetSize}
                  </span>
                </button>
              </div>
            )}

            {activeTab === 'manuals' && (
              <div className="flex flex-col gap-2">
                {product.manuals.map((doc) => (
                  <button
                    key={doc.id}
                    type="button"
                    onClick={() => handleDownload(doc.title)}
                    className="w-full rounded-xl border border-light-outline-variant bg-light-surface-container-low px-3 py-2.5 flex items-center justify-between gap-2 hover:border-navy-action transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="px-1.5 py-0.5 rounded bg-navy-tint text-navy-action font-mono text-[10px] font-semibold shrink-0">
                        {doc.type}
                      </span>
                      <span className="font-mono text-[12px] text-light-on-surface truncate">
                        {downloadedFile === doc.title ? 'Prepared download...' : doc.title}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0 text-light-on-surface-variant">
                      <span className="font-mono text-[11px]">{doc.size}</span>
                      <Download className="size-3.5 text-navy-action" />
                    </div>
                  </button>
                ))}
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="flex flex-col gap-3 divide-y divide-light-outline-variant">
                {product.reviews.map((rev) => (
                  <div key={rev.id} className="pt-3 first:pt-0 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-label text-[13px] font-bold text-light-on-surface">
                        {rev.author} •{' '}
                        <span className="font-normal text-light-on-surface-variant">
                          {rev.company}
                        </span>
                      </span>
                      <span className="font-body text-[11px] text-light-on-surface-variant">
                        {rev.date}
                      </span>
                    </div>
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="size-3.5 text-brand-lime fill-brand-lime" />
                      ))}
                    </div>
                    <p className="font-body text-[13px] leading-[19px] text-light-on-surface-variant">
                      {rev.comment}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Image Zoom Lightbox */}
      {zoomOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Zoomed product image"
          className="fixed inset-0 z-50 bg-navy-deep/80 flex items-center justify-center p-4"
          onClick={() => setZoomOpen(false)}
        >
          <div
            className="bg-light-surface rounded-2xl p-4 w-full max-w-[340px] relative flex flex-col gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-end">
              <button
                type="button"
                onClick={() => setZoomOpen(false)}
                aria-label="Close zoom"
                className="w-8 h-8 rounded-full bg-light-surface-container flex items-center justify-center text-navy-deep cursor-pointer"
              >
                <X className="size-4" />
              </button>
            </div>
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-64 object-contain"
            />
            <p className="font-title text-[14px] font-semibold text-center text-light-on-surface">
              {product.name}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
