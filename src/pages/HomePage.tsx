import { useEffect, useState } from 'react'
import {
  ArrowRight,
  Check,
  Cog,
  Fan,
  Gauge,
  Orbit,
  Radio,
  Search,
  Star,
  Thermometer,
  Wind,
  Wrench,
  X,
  Zap,
} from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import {
  formatCurrency,
  HERO_SLIDES,
  PRODUCTS,
  type FilterCategory,
  type Product,
} from '@/data/catalog'
import { cn } from '@/lib/utils'

interface HomeScreenProps {
  searchQuery: string
  onSearchChange: (value: string) => void
  onSearchSubmit: () => void
  onOpenCatalog: (category?: FilterCategory) => void
  onOpenProduct: (productId: string) => void
  onOpenConfigurator: () => void
  onOpenProfile: () => void
  onAddToCart: (product: Product) => void
}

const CATEGORIES: {
  id: string
  label: string
  icon: typeof Orbit
  action: 'product' | 'catalog'
  target: string
  filter?: FilterCategory
}[] = [
  { id: 'coriolis', label: 'Coriolis', icon: Orbit, action: 'product', target: 'coriolis-mass' },
  { id: 'magnetic', label: 'Magnetic', icon: Zap, action: 'catalog', target: 'liquid', filter: 'liquid' },
  { id: 'vortex', label: 'Vortex', icon: Wind, action: 'catalog', target: 'specialty', filter: 'specialty' },
  { id: 'ultrasonic', label: 'Ultrasonic', icon: Radio, action: 'catalog', target: 'ultrasonic', filter: 'ultrasonic' },
  { id: 'thermal', label: 'Thermal', icon: Thermometer, action: 'catalog', target: 'gas', filter: 'gas' },
  { id: 'turbine', label: 'Turbine', icon: Fan, action: 'catalog', target: 'liquid', filter: 'liquid' },
  { id: 'valves', label: 'Control Valves', icon: Gauge, action: 'catalog', target: 'valves', filter: 'valves' },
  { id: 'automation', label: 'Automation', icon: Cog, action: 'catalog', target: 'all', filter: 'all' },
]

export function HomeScreen({
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  onOpenCatalog,
  onOpenProduct,
  onOpenConfigurator,
  onOpenProfile: _onOpenProfile,
  onAddToCart,
}: HomeScreenProps) {
  const [slideIdx, setSlideIdx] = useState(0)
  const [justAddedId, setJustAddedId] = useState<string | null>(null)
  const activeSlide = HERO_SLIDES[slideIdx]
  const featuredProducts = PRODUCTS.slice(0, 6)

  useEffect(() => {
    const interval = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)
    }, 2000)
    return () => window.clearInterval(interval)
  }, [])

  const handleQuickAdd = (product: Product) => {
    onAddToCart(product)
    setJustAddedId(product.id)
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr))
    }, 900)
  }

  return (
    <div className="min-h-screen w-full max-w-[480px] mx-auto bg-light-surface-container-low flex flex-col relative pb-24">
      {/* Top Lime Green Header */}
      <header className="bg-accent text-accent-foreground border-b border-border/60 px-3 pt-4 pb-3 flex items-center justify-between gap-2 sticky top-0 z-30 shadow-sm">
        <div className="flex items-center justify-between gap-2 min-w-0 w-full">
          <div className="flex items-center gap-2 min-w-0">
            <img
              src="/tfm-badge.png"
              alt="Tactical Flow Meter logo"
              className="w-8 h-8 rounded-md object-contain shrink-0"
            />
            <span className="font-headline text-[17px] sm:text-[18px] leading-[24px] font-bold text-navy-deep tracking-[-0.15px] truncate">
              TFM TACTICAL
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-2.5 pt-3 flex flex-col gap-4 sm:gap-5 min-w-0">
        {/* Search Bar */}
        <div className="relative">
          <form
            onSubmit={(e) => {
              e.preventDefault()
              onSearchSubmit()
            }}
          >
            <label className="relative flex items-center w-full">
              <span className="sr-only">Search flow meters, valves, products</span>
              <span
                aria-hidden="true"
                className="absolute left-3.5 text-light-on-surface-variant flex items-center pointer-events-none"
              >
                <Search className="size-4" />
              </span>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search flow meters, valves, products..."
                className="w-full rounded-xl border border-light-outline-variant bg-light-surface pl-10 pr-9 py-2.5 font-body text-[13px] leading-[18px] text-light-on-surface placeholder:text-light-on-surface-variant shadow-2xs outline-none focus:border-navy-action focus:ring-2 focus:ring-navy-action/15"
              />
              {searchQuery.trim() && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 text-light-on-surface-variant hover:text-light-on-surface p-1 cursor-pointer"
                >
                  <X className="size-4" />
                </button>
              )}
            </label>
          </form>

          {searchQuery.trim() && (
            <div className="absolute left-0 right-0 top-full mt-1.5 z-20 rounded-xl border border-light-outline-variant bg-light-surface shadow-lg overflow-hidden">
              {(() => {
                const q = searchQuery.trim().toLowerCase()
                const matches = PRODUCTS.filter(
                  (p) =>
                    p.name.toLowerCase().includes(q) ||
                    p.shortName.toLowerCase().includes(q) ||
                    p.badgeSpec.toLowerCase().includes(q),
                ).slice(0, 4)

                if (matches.length === 0) {
                  return (
                    <p className="px-3.5 py-3 font-body text-[12px] text-light-on-surface-variant">
                      No matching products found.
                    </p>
                  )
                }

                return (
                  <div className="divide-y divide-light-outline-variant">
                    {matches.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onOpenProduct(item.id)}
                        className="w-full px-3 py-2 flex items-center gap-2.5 text-left hover:bg-light-surface-container-low transition-colors cursor-pointer"
                      >
                        <img
                          src={item.image}
                          alt={item.shortName}
                          className="w-9 h-9 rounded-lg object-contain bg-light-surface-container-low p-1 shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="font-title text-[12px] font-semibold text-light-on-surface truncate">
                            {item.shortName}
                          </p>
                          <p className="font-mono text-[10px] text-light-on-surface-variant truncate">
                            {item.badgeSpec}
                          </p>
                        </div>
                        <span className="font-display text-[12px] font-bold text-navy-deep tabular-nums shrink-0">
                          {formatCurrency(item.price)}
                        </span>
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={onSearchSubmit}
                      className="w-full px-3 py-2 text-center font-label text-[12px] font-semibold text-navy-action hover:bg-light-surface-container-low cursor-pointer"
                    >
                      View all results in Products
                    </button>
                  </div>
                )
              })()}
            </div>
          )}
        </div>

        {/* Hero Carousel: All 5 Matching Banners */}
        <section
          aria-label="Featured Flow Meter Banners"
          className="bg-light-surface rounded-2xl border border-light-outline-variant p-1.5 shadow-md flex flex-col gap-2"
        >
          <div className="relative overflow-hidden rounded-xl">
            <div className="bg-slate-100 border border-slate-200 rounded-xl p-4 flex flex-col gap-3">
              <header className="flex flex-col gap-1 text-center">
                {slideIdx === 0 ? (
                  <h1 className="font-display text-[20px] leading-[26px] font-extrabold tracking-[-0.25px] text-navy-deep uppercase">
                    {activeSlide.title}
                  </h1>
                ) : (
                  <h2 className="font-display text-[20px] leading-[26px] font-extrabold tracking-[-0.25px] text-navy-deep uppercase">
                    {activeSlide.title}
                  </h2>
                )}
                <p className="font-title text-[15px] leading-[20px] font-semibold text-light-on-surface">
                  {activeSlide.subtitle}
                </p>
              </header>

              {activeSlide.action === 'configurator' ? (
                <button
                  type="button"
                  onClick={onOpenConfigurator}
                  className="grid grid-cols-5 gap-2 items-center text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-navy-deep rounded-xl"
                >
                  <div className="col-span-3 rounded-xl overflow-hidden bg-gradient-to-b from-white via-slate-50 to-slate-200/70 h-40 flex items-center justify-center p-2 shadow-inner">
                    <img
                      src={activeSlide.image}
                      alt={activeSlide.title}
                      className="w-full h-full object-contain mix-blend-multiply"
                    />
                  </div>
                  <div className="col-span-2 flex flex-col gap-2 pl-1">
                    <span className="inline-flex w-fit rounded-md bg-navy-deep px-2 py-0.5 font-label text-[10px] font-bold uppercase tracking-wide text-on-navy-deep">
                      4-Step Builder
                    </span>
                    <span className="font-body text-[12px] leading-[16px] text-on-brand-lime font-medium">
                      Instant B2B pricing &amp; part #
                    </span>
                    <span className="inline-flex w-fit items-center gap-1 rounded-full bg-light-surface px-2.5 py-1 font-label text-[11px] font-bold text-navy-deep shadow-xs">
                      Configure <ArrowRight className="size-3" />
                    </span>
                  </div>
                </button>
              ) : slideIdx === 0 ? (
                <button
                  type="button"
                  onClick={() => onOpenCatalog('all')}
                  className="relative w-full h-40 rounded-xl overflow-hidden bg-gradient-to-b from-white via-slate-50 to-slate-200/70 px-2.5 py-2.5 flex items-center justify-between gap-1 shadow-inner cursor-pointer focus:outline-none focus:ring-2 focus:ring-navy-deep"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#336B00]/18 to-transparent"
                  />
                  {[
                    { src: '/images/meters/coriolis-meter.webp', alt: 'Coriolis Flow Meter' },
                    { src: '/images/meters/magnetic-meter.webp', alt: 'Magnetic Flow Meter' },
                    { src: '/images/meters/vortex-meter.webp', alt: 'Vortex Flow Meter' },
                    { src: '/images/meters/thermal-meter.webp', alt: 'Thermal Flow Meter' },
                  ].map((meter) => (
                    <img
                      key={meter.alt}
                      src={meter.src}
                      alt={meter.alt}
                      className="relative z-10 w-1/4 h-full object-contain mix-blend-multiply drop-shadow-[0_4px_6px_rgba(11,32,0,0.18)]"
                    />
                  ))}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    activeSlide.action === 'catalog'
                      ? onOpenCatalog('all')
                      : onOpenProduct(activeSlide.targetProductId)
                  }
                  className="relative block w-full h-40 rounded-xl overflow-hidden bg-gradient-to-b from-white via-slate-50 to-slate-200/70 p-2.5 shadow-inner cursor-pointer focus:outline-none focus:ring-2 focus:ring-navy-deep"
                >
                  <img
                    src={activeSlide.image}
                    alt={activeSlide.title}
                    className="w-full h-full object-contain mix-blend-multiply drop-shadow-[0_4px_6px_rgba(11,32,0,0.18)]"
                  />
                </button>
              )}
            </div>
          </div>

          {/* Centered 5 Carousel Pagination Dots */}
          <div
            className="flex items-center justify-center gap-1.5 py-0.5"
            role="tablist"
            aria-label="Hero carousel slides"
          >
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setSlideIdx(idx)}
                aria-label={`Slide ${idx + 1}`}
                aria-selected={slideIdx === idx}
                className={cn(
                  'h-2 rounded-full transition-all duration-120 cursor-pointer',
                  slideIdx === idx
                    ? 'w-5 bg-navy-deep'
                    : 'w-2 bg-light-surface-container-high hover:bg-light-outline',
                )}
              />
            ))}
          </div>
        </section>

        {/* Quick Configurator CTA */}
        <section aria-label="Quick Configurator">
          <button
            type="button"
            onClick={onOpenConfigurator}
            className="w-full text-left bg-light-surface rounded-2xl border border-light-outline-variant p-4 shadow-sm flex items-center justify-between gap-3 transition-colors duration-120 hover:border-brand-lime cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-brand-lime-tint text-brand-lime-dark flex items-center justify-center shrink-0">
                <Wrench className="size-6" />
              </div>
              <div className="flex flex-col">
                <h2 className="font-title text-[15px] leading-[20px] font-semibold text-light-on-surface">
                  Build Your Flow Meter
                </h2>
                <p className="font-body text-[13px] leading-[19px] text-light-on-surface-variant">
                  Quick configurator • Instant B2B pricing
                </p>
              </div>
            </div>
            <ArrowRight className="size-[22px] text-navy-deep shrink-0" />
          </button>
        </section>

        {/* Category Grid (8 Categories, 2x4) */}
        <section aria-label="Product Categories" className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-[18px] leading-[24px] font-bold tracking-[-0.15px] text-light-on-surface">
              Meter &amp; Valve Categories
            </h2>
            <button
              type="button"
              onClick={() => onOpenCatalog('all')}
              className="font-label text-[12px] leading-[16px] font-semibold tracking-[0.15px] text-navy-action hover:underline cursor-pointer"
            >
              View All
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:gap-3 items-stretch">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() =>
                    cat.action === 'product'
                      ? onOpenProduct(cat.target)
                      : onOpenCatalog(cat.filter ?? 'all')
                  }
                  className="h-full min-w-0 text-left bg-light-surface rounded-xl border border-light-outline-variant p-2.5 sm:p-3 flex items-center gap-2.5 sm:gap-3 transition-colors duration-120 hover:border-navy-action cursor-pointer"
                >
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-light-surface-container-low text-navy-action flex items-center justify-center shrink-0">
                    <Icon className="size-5 sm:size-[22px]" />
                  </div>
                  <span className="font-label text-[13px] sm:text-[14px] leading-[17px] font-bold tracking-[0.1px] text-light-on-surface truncate">
                    {cat.label}
                  </span>
                </button>
              )
            })}
          </div>
        </section>

        {/* Featured Products Section */}
        <section aria-label="Featured Products" className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-[18px] leading-[24px] font-bold tracking-[-0.15px] text-light-on-surface">
              Featured Products
            </h2>
            <button
              type="button"
              onClick={() => onOpenCatalog('all')}
              className="font-label text-[12px] leading-[16px] font-semibold tracking-[0.15px] text-navy-action hover:underline cursor-pointer"
            >
              See Catalog
            </button>
          </div>

          <div className="flex gap-2.5 sm:gap-3 overflow-x-auto pb-1 snap-x snap-mandatory no-scrollbar">
            {featuredProducts.map((product) => {
              const isAdded = justAddedId === product.id
              return (
                <Card
                  key={product.id}
                  size="sm"
                  className="w-[152px] sm:w-[164px] shrink-0 snap-start bg-light-surface rounded-2xl border border-light-outline-variant ring-0 shadow-2xs flex flex-col justify-between gap-2 py-3"
                >
                  <CardContent className="px-3 flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenProduct(product.id)}
                      aria-label={`View ${product.name}`}
                      className="w-full bg-light-surface-container-low rounded-xl p-2 aspect-square flex items-center justify-center overflow-hidden cursor-pointer hover:bg-light-surface-container transition-colors"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-contain mix-blend-multiply"
                      />
                    </button>

                    <span className="inline-flex w-fit items-center rounded-[6px] bg-navy-tint px-1.5 py-0.5 font-mono text-[10px] font-medium text-navy-action">
                      {product.badgeSpec}
                    </span>

                    <button
                      type="button"
                      onClick={() => onOpenProduct(product.id)}
                      className="text-left font-title text-[14px] leading-[18px] font-bold text-light-on-surface hover:text-navy-action transition-colors cursor-pointer line-clamp-1"
                    >
                      {product.shortName}
                    </button>

                    <div className="flex items-center gap-1 text-[11px] font-body text-light-on-surface-variant">
                      <Star className="size-3.5 text-brand-lime fill-brand-lime shrink-0" />
                      <span className="font-medium text-light-on-surface">
                        {product.rating.toFixed(1)}
                      </span>
                      <span>({product.reviewCount})</span>
                    </div>
                  </CardContent>

                  <CardContent className="px-2.5 flex items-center justify-between gap-1 pt-0.5 min-w-0">
                    <span className="font-display text-[12.5px] tracking-tight font-extrabold text-light-on-surface tabular-nums truncate">
                      {formatCurrency(product.price)}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleQuickAdd(product)}
                      className={cn(
                        'rounded-full font-label font-semibold transition-colors cursor-pointer flex items-center justify-center shrink-0',
                        isAdded
                          ? 'bg-brand-lime text-on-brand-lime px-2 py-1 gap-0.5 text-[10px]'
                          : 'bg-navy-action text-on-navy-action hover:bg-navy-deep px-2.5 py-1 gap-1 text-[11px]',
                      )}
                    >
                      {isAdded ? (
                        <>
                          <Check className="size-3" />
                          <span>Added</span>
                        </>
                      ) : (
                        'Add'
                      )}
                    </button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </section>
      </main>
    </div>
  )
}
