import { useMemo, useState } from 'react'
import {
  ArrowLeft,
  Check,
  ChevronDown,
  Heart,
  Search,
  SlidersHorizontal,
  Star,
  X,
} from 'lucide-react'
import {
  formatCurrency,
  PRODUCTS,
  type FilterCategory,
  type Product,
} from '@/data/catalog'
import { cn } from '@/lib/utils'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

type SortOption = 'best-selling' | 'price-asc' | 'price-desc' | 'accuracy'

interface CatalogScreenProps {
  mode: 'catalog' | 'saved'
  activeCategory: FilterCategory
  searchQuery: string
  savedIds: string[]
  onCategoryChange: (category: FilterCategory) => void
  onSearchChange: (q: string) => void
  onBack: () => void
  onOpenConfigurator: () => void
  onOpenProduct: (productId: string) => void
  onAddToCart: (product: Product) => void
  onToggleSave: (productId: string) => void
  onSwitchToCatalog: () => void
}

const FILTER_PILLS: { id: FilterCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'liquid', label: 'Liquid' },
  { id: 'gas', label: 'Gas' },
  { id: 'specialty', label: 'Specialty' },
  { id: 'ultrasonic', label: 'Ultrasonic' },
  { id: 'valves', label: 'Valves' },
]

export function CatalogScreen({
  mode,
  activeCategory,
  searchQuery,
  savedIds,
  onCategoryChange,
  onSearchChange,
  onBack,
  onOpenConfigurator,
  onOpenProduct,
  onAddToCart,
  onToggleSave,
  onSwitchToCatalog,
}: CatalogScreenProps) {
  const [sortBy, setSortBy] = useState<SortOption>('best-selling')
  const [justAddedId, setJustAddedId] = useState<string | null>(null)

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    const list = PRODUCTS.filter((p) => {
      if (mode === 'saved' && !savedIds.includes(p.id)) return false
      if (mode === 'catalog' && activeCategory !== 'all' && !p.categories.includes(activeCategory)) {
        return false
      }
      if (!q) return true
      return (
        p.name.toLowerCase().includes(q) ||
        p.shortName.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.badgeSpec.toLowerCase().includes(q)
      )
    })

    const sorted = [...list]
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price)
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price)
    } else if (sortBy === 'accuracy') {
      sorted.sort((a, b) => parseFloat(a.accuracy) - parseFloat(b.accuracy))
    } else {
      sorted.sort((a, b) => b.reviewCount - a.reviewCount)
    }
    return sorted
  }, [mode, activeCategory, searchQuery, savedIds, sortBy])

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
      <header className="bg-accent text-accent-foreground border-b border-border/60 px-3.5 sm:px-4 pt-4 pb-3 flex items-center justify-between gap-2 sticky top-0 z-30 shadow-sm">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to Home"
            className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-light-surface text-navy-deep hover:bg-light-surface-container transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft className="size-5" />
          </button>
          <h1 className="font-headline text-[18px] sm:text-[20px] leading-[26px] font-bold tracking-[-0.25px] text-navy-deep truncate">
            {mode === 'saved' ? 'Saved Meters' : 'Flow Meters'}
          </h1>
        </div>
        <button
          type="button"
          onClick={onOpenConfigurator}
          className="inline-flex items-center gap-1.5 bg-navy-deep text-on-navy-deep px-3 py-1.5 rounded-full font-label text-[12px] leading-[16px] font-semibold tracking-[0.15px] cursor-pointer hover:opacity-95 transition-opacity shrink-0"
        >
          <SlidersHorizontal className="size-3.5" />
          <span>Configure</span>
        </button>
      </header>

      {/* Filter Dropdown & Sort Bar */}
      <div className="px-2.5 pt-3 flex flex-col gap-2.5">
        <div className="flex items-center justify-between gap-2">
          {mode === 'catalog' ? (
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="font-label text-[12px] leading-[16px] font-semibold text-light-on-surface-variant shrink-0">
                Category:
              </span>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    aria-label="Category Filters"
                    className="inline-flex h-8 min-w-[100px] items-center justify-between gap-1.5 rounded-lg border border-light-outline-variant bg-light-surface px-2.5 font-label text-[12px] leading-[16px] font-semibold text-light-on-surface hover:border-navy-action transition-colors cursor-pointer"
                  >
                    <span className="truncate">
                      {FILTER_PILLS.find((p) => p.id === activeCategory)?.label ?? 'All'}
                    </span>
                    <ChevronDown className="size-3.5 shrink-0 text-light-on-surface-variant" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="start"
                  className="min-w-[160px] bg-light-surface text-light-on-surface border border-light-outline-variant"
                >
                  <DropdownMenuRadioGroup
                    value={activeCategory}
                    onValueChange={(value) => onCategoryChange(value as FilterCategory)}
                  >
                    {FILTER_PILLS.map((pill) => (
                      <DropdownMenuRadioItem
                        key={pill.id}
                        value={pill.id}
                        className="font-label text-[12px]"
                      >
                        {pill.label}
                      </DropdownMenuRadioItem>
                    ))}
                  </DropdownMenuRadioGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          ) : (
            <div />
          )}

          <div className="flex items-center gap-1.5 min-w-0">
            <span className="font-label text-[12px] leading-[16px] font-semibold text-light-on-surface-variant shrink-0">
              Sort:
            </span>
            <Select value={sortBy} onValueChange={(v) => setSortBy(v as SortOption)}>
              <SelectTrigger
                size="sm"
                aria-label="Sort products"
                className="h-8 min-w-[116px] max-w-full rounded-lg border-light-outline-variant bg-light-surface font-label text-[12px] leading-[16px] font-semibold text-light-on-surface"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent
                position="popper"
                align="end"
                className="max-w-[calc(100vw-2rem)] bg-light-surface text-light-on-surface border border-light-outline-variant"
              >
                <SelectItem value="best-selling" className="font-label text-[12px]">
                  Best Selling
                </SelectItem>
                <SelectItem value="price-asc" className="font-label text-[12px]">
                  Price: Low to High
                </SelectItem>
                <SelectItem value="price-desc" className="font-label text-[12px]">
                  Price: High to Low
                </SelectItem>
                <SelectItem value="accuracy" className="font-label text-[12px]">
                  Highest Accuracy
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {searchQuery.trim() && (
          <div className="flex items-center justify-between gap-2 bg-light-surface-container-low rounded-lg px-3 py-1.5 border border-light-outline-variant">
            <div className="flex items-center gap-2 text-[12px] text-light-on-surface-variant truncate">
              <Search className="size-3.5 shrink-0" />
              <span className="truncate">
                Filter: <strong className="text-light-on-surface">{searchQuery}</strong>
              </span>
            </div>
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
            >
              <X className="size-4" />
            </button>
          </div>
        )}
      </div>

      {/* 2-Column Product Grid */}
      <main className="flex-1 px-2.5 pt-3">
        {filteredProducts.length === 0 ? (
          <div className="bg-light-surface rounded-2xl border border-light-outline-variant p-6 text-center flex flex-col items-center gap-3 mt-4">
            <Heart className="size-8 text-light-outline" />
            <div className="space-y-1">
              <h2 className="font-title text-[15px] font-semibold text-light-on-surface">
                {mode === 'saved' ? 'No Saved Flow Meters Yet' : 'No Matching Models'}
              </h2>
              <p className="font-body text-[13px] text-light-on-surface-variant">
                {mode === 'saved'
                  ? 'Tap the heart icon on any meter to bookmark specs for your plant.'
                  : 'Try clearing your search or switching category filters.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onSearchChange('')
                onCategoryChange('all')
                if (mode === 'saved') onSwitchToCatalog()
              }}
              className="px-4 py-2 rounded-full bg-navy-deep text-on-navy-deep font-label text-[12px] font-semibold cursor-pointer"
            >
              Browse All Models
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 items-stretch">
            {filteredProducts.map((product) => {
              const isSaved = savedIds.includes(product.id)
              const isAdded = justAddedId === product.id

              return (
                <article
                  key={product.id}
                  className="min-w-0 overflow-hidden bg-light-surface rounded-2xl border border-light-outline-variant p-2.5 sm:p-3 flex flex-col justify-between gap-2.5 h-full shadow-2xs"
                >
                  <div className="flex flex-col gap-2">
                    <div className="relative bg-light-surface-container-low rounded-xl p-2 aspect-square flex items-center justify-center overflow-hidden">
                      <button
                        type="button"
                        onClick={() => onOpenProduct(product.id)}
                        className="w-full h-full flex items-center justify-center cursor-pointer"
                        aria-label={`View ${product.name}`}
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-contain mix-blend-multiply"
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleSave(product.id)}
                        aria-label={isSaved ? `Remove ${product.shortName} from saved` : `Save ${product.shortName}`}
                        className={cn(
                          'absolute top-1.5 right-1.5 w-6 h-6 rounded-full flex items-center justify-center transition-colors cursor-pointer',
                          isSaved
                            ? 'bg-light-surface text-light-error shadow-xs'
                            : 'bg-light-surface/80 text-light-outline hover:text-light-on-surface',
                        )}
                      >
                        <Heart className="size-3.5" fill={isSaved ? 'currentColor' : 'none'} />
                      </button>
                    </div>

                    <span className="inline-flex w-fit items-center rounded-[6px] bg-navy-tint px-1.5 py-0.5 font-mono text-[10px] font-medium text-navy-action">
                      {product.badgeSpec}
                    </span>

                    <button
                      type="button"
                      onClick={() => onOpenProduct(product.id)}
                      className="text-left font-title text-[14px] leading-[18px] font-bold text-light-on-surface hover:text-navy-action transition-colors cursor-pointer"
                    >
                      {product.shortName}
                    </button>

                    <div className="flex items-center gap-1 text-[11px] font-body text-light-on-surface-variant">
                      <Star className="size-3.5 text-brand-lime fill-brand-lime shrink-0" />
                      <span className="font-medium text-light-on-surface">{product.rating.toFixed(1)}</span>
                      <span>({product.reviewCount})</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-1 pt-1 min-w-0">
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
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </main>
    </div>
  )
}
