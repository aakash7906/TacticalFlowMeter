import { useState } from 'react'
import {
  ArrowLeft,
  Award,
  Check,
  CheckCircle2,
  ChevronRight,
  Download,
  FileClock,
  Headphones,
  Heart,
  Landmark,
  Mail,
  MapPin,
  Phone,
  Sliders,
  Star,
} from 'lucide-react'
import {
  formatCurrency,
  PRODUCTS,
  type OrderRecord,
  type Product,
  type SavedConfigRecord,
} from '@/data/catalog'

type ProfileSection =
  | null
  | 'saved'
  | 'orders'
  | 'configs'
  | 'certs'
  | 'credit'
  | 'addresses'
  | 'support'

interface ProfileScreenProps {
  orders: OrderRecord[]
  savedConfigs: SavedConfigRecord[]
  savedIds: string[]
  onBack: () => void
  onLoadConfig: (config: SavedConfigRecord) => void
  onOpenProduct: (productId: string) => void
  onAddToCart: (product: Product) => void
  onToggleSave: (productId: string) => void
  onBrowseCatalog: () => void
}

export function ProfileScreen({
  orders,
  savedConfigs,
  savedIds,
  onBack,
  onLoadConfig,
  onOpenProduct,
  onAddToCart,
  onToggleSave,
  onBrowseCatalog,
}: ProfileScreenProps) {
  const [activeSection, setActiveSection] = useState<ProfileSection>(null)
  const [downloadedCert, setDownloadedCert] = useState<string | null>(null)
  const [justAddedId, setJustAddedId] = useState<string | null>(null)

  const savedProducts = PRODUCTS.filter((p) => savedIds.includes(p.id))

  const handleQuickAdd = (product: Product) => {
    onAddToCart(product)
    setJustAddedId(product.id)
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr))
    }, 900)
  }

  const menuItems: {
    id: Exclude<ProfileSection, null>
    label: string
    icon: typeof FileClock
  }[] = [
    { id: 'saved', label: `Saved Meters (${savedProducts.length})`, icon: Heart },
    { id: 'orders', label: 'Order History', icon: FileClock },
    { id: 'configs', label: 'Saved Flow Meter Configurations', icon: Sliders },
    { id: 'certs', label: 'Calibration Certificates & Downloads', icon: Award },
    { id: 'credit', label: 'Wire Transfer & Credit Application', icon: Landmark },
    { id: 'addresses', label: 'Shipping Addresses', icon: MapPin },
    { id: 'support', label: 'Support', icon: Headphones },
  ]

  const sectionTitle =
    menuItems.find((m) => m.id === activeSection)?.label ?? 'User Profile'

  return (
    <div className="min-h-screen w-full max-w-[480px] mx-auto bg-light-surface-container-low flex flex-col relative pb-24">
      {/* Top Sticky Lime Green Header */}
      <header className="bg-accent text-accent-foreground border-b border-border/60 px-3.5 sm:px-4 pt-4 pb-3 flex items-center justify-between gap-2 sticky top-0 z-30 shadow-sm">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => (activeSection ? setActiveSection(null) : onBack())}
            aria-label="Back"
            className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-light-surface text-navy-deep hover:bg-light-surface-container transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft className="size-5" />
          </button>
          <h1 className="font-headline text-[18px] leading-[24px] font-bold tracking-[-0.15px] text-navy-deep truncate">
            {activeSection ? sectionTitle : 'User Profile'}
          </h1>
        </div>
      </header>

      <main className="flex-1 px-2.5 pt-4 flex flex-col gap-4">
        {!activeSection ? (
          <>
            {/* Profile Identity Card */}
            <section className="bg-light-surface rounded-2xl border border-light-outline-variant p-4 flex flex-col gap-3 shadow-2xs">
              <div className="flex items-center gap-3.5">
                <img
                  src="/images/profile/marcus-avatar.jpg"
                  alt="Marcus Vance"
                  className="w-14 h-14 rounded-full object-cover ring-2 ring-brand-lime shrink-0"
                />
                <div className="min-w-0">
                  <h2 className="font-headline text-[17px] leading-[22px] font-bold text-light-on-surface">
                    Marcus Vance
                  </h2>
                </div>
              </div>

              <div className="border-t border-light-outline-variant pt-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-tint px-3 py-1 font-label text-[12px] font-semibold text-navy-action">
                  <CheckCircle2 className="size-3.5 fill-navy-action text-white" />
                  <span>Verified B2B Industrial Account</span>
                </span>
              </div>
            </section>

            {/* Menu List Card */}
            <section className="bg-light-surface rounded-2xl border border-light-outline-variant divide-y divide-light-outline-variant overflow-hidden shadow-2xs">
              {menuItems.map((item) => {
                const Icon = item.icon
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveSection(item.id)}
                    className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-light-surface-container-low transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Icon className="size-[18px] text-navy-action shrink-0" />
                      <span className="font-title text-[14px] font-medium text-light-on-surface leading-snug">
                        {item.label}
                      </span>
                    </div>
                    <ChevronRight className="size-4 text-light-outline shrink-0" />
                  </button>
                )
              })}
            </section>
          </>
        ) : (
          <section className="flex flex-col gap-3">
            {activeSection === 'saved' && (
              savedProducts.length === 0 ? (
                <div className="bg-light-surface rounded-2xl border border-light-outline-variant p-6 text-center flex flex-col items-center gap-3">
                  <Heart className="size-8 text-light-outline" />
                  <div className="space-y-1">
                    <h2 className="font-title text-[15px] font-semibold text-light-on-surface">
                      No Saved Flow Meters Yet
                    </h2>
                    <p className="font-body text-[13px] text-light-on-surface-variant">
                      Tap the heart icon on any meter in the catalog to bookmark it here.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onBrowseCatalog}
                    className="rounded-full bg-navy-deep px-5 py-2 font-label text-[12px] font-semibold text-on-navy-deep cursor-pointer"
                  >
                    Browse Catalog
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  {savedProducts.map((product) => {
                    const added = justAddedId === product.id
                    return (
                      <article
                        key={product.id}
                        className="bg-light-surface rounded-2xl border border-light-outline-variant p-3 flex flex-col justify-between gap-2.5 shadow-2xs"
                      >
                        <div className="relative rounded-xl bg-light-surface-container-low h-32 p-2 flex items-center justify-center overflow-hidden">
                          <button
                            type="button"
                            onClick={() => onOpenProduct(product.id)}
                            aria-label={`View ${product.name}`}
                            className="w-full h-full flex items-center justify-center cursor-pointer"
                          >
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-full h-full object-contain"
                            />
                          </button>
                          <button
                            type="button"
                            onClick={() => onToggleSave(product.id)}
                            aria-label={`Remove ${product.shortName} from saved`}
                            className="absolute top-2 right-2 w-7 h-7 rounded-full bg-light-surface/90 border border-light-outline-variant flex items-center justify-center cursor-pointer hover:scale-105 transition-transform"
                          >
                            <Heart className="size-3.5 fill-semantic-error text-semantic-error" />
                          </button>
                        </div>

                        <div className="flex flex-col gap-1">
                          <span className="inline-flex w-fit items-center rounded-md bg-navy-tint px-2 py-0.5 font-mono text-[10px] font-semibold text-navy-action">
                            {product.badgeSpec}
                          </span>
                          <button
                            type="button"
                            onClick={() => onOpenProduct(product.id)}
                            className="text-left font-title text-[13px] leading-[18px] font-semibold text-light-on-surface line-clamp-2 hover:text-navy-action cursor-pointer"
                          >
                            {product.shortName}
                          </button>
                          <div className="flex items-center gap-1 text-[11px] text-light-on-surface-variant">
                            <Star className="size-3 fill-brand-lime text-brand-lime" />
                            <span className="font-semibold text-light-on-surface">
                              {product.rating.toFixed(1)}
                            </span>
                            <span>({product.reviewCount})</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-1.5 pt-1">
                          <span className="font-display text-[14px] font-extrabold text-light-on-surface tabular-nums">
                            {formatCurrency(product.price)}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleQuickAdd(product)}
                            className={`rounded-full font-label text-[11px] font-bold transition-colors cursor-pointer shrink-0 flex items-center justify-center ${
                              added
                                ? 'bg-brand-lime text-on-brand-lime px-2.5 py-1.5 gap-0.5'
                                : 'bg-navy-deep text-on-navy-deep px-3 py-1.5 hover:bg-navy-action'
                            }`}
                          >
                            {added ? (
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
              )
            )}

            {activeSection === 'orders' && (
              <div className="flex flex-col gap-2.5">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="bg-light-surface rounded-2xl border border-light-outline-variant p-4 flex flex-col gap-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[12px] font-semibold text-navy-action">
                        {order.id}
                      </span>
                      <span className="rounded-full bg-brand-lime-soft px-2.5 py-0.5 font-label text-[11px] font-bold text-brand-lime-dark">
                        {order.status}
                      </span>
                    </div>
                    <p className="font-title text-[13px] font-semibold text-light-on-surface">
                      {order.summary}
                    </p>
                    <div className="flex items-center justify-between text-[12px] text-light-on-surface-variant pt-1 border-t border-light-outline-variant">
                      <span>
                        {order.date} • {order.paymentMethod}
                      </span>
                      <span className="font-display font-bold text-light-on-surface tabular-nums">
                        {formatCurrency(order.total)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeSection === 'configs' && (
              <div className="flex flex-col gap-2.5">
                {savedConfigs.map((cfg) => (
                  <div
                    key={cfg.id}
                    className="bg-light-surface rounded-2xl border border-light-outline-variant p-4 flex flex-col gap-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-title text-[14px] font-bold text-light-on-surface">
                        {cfg.name}
                      </span>
                      <span className="font-display text-[14px] font-extrabold text-light-on-surface tabular-nums">
                        {formatCurrency(cfg.price)}
                      </span>
                    </div>
                    <span className="w-fit rounded bg-navy-tint px-2 py-0.5 font-mono text-[11px] text-navy-action">
                      {cfg.partNumber}
                    </span>
                    <div className="flex items-center justify-between pt-1">
                      <span className="font-body text-[11px] text-light-on-surface-variant">
                        Updated {cfg.updatedAt}
                      </span>
                      <button
                        type="button"
                        onClick={() => onLoadConfig(cfg)}
                        className="rounded-full bg-navy-deep px-3 py-1 font-label text-[11px] font-semibold text-white cursor-pointer"
                      >
                        Load in Configurator
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeSection === 'certs' && (
              <div className="flex flex-col gap-2.5">
                {[
                  { id: 'c1', title: 'NIST_Cert_TFM-COR-316L_SN99412.pdf', date: 'Nov 18, 2026' },
                  { id: 'c2', title: 'ISO17025_Traceability_Mag_SN44210.pdf', date: 'Oct 29, 2026' },
                ].map((cert) => (
                  <button
                    key={cert.id}
                    type="button"
                    onClick={() => {
                      setDownloadedCert(cert.id)
                      window.setTimeout(() => setDownloadedCert(null), 1600)
                    }}
                    className="bg-light-surface rounded-2xl border border-light-outline-variant p-4 flex items-center justify-between gap-2 text-left hover:border-navy-action cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="font-mono text-[12px] font-medium text-light-on-surface truncate">
                        {downloadedCert === cert.id ? 'Certificate downloaded!' : cert.title}
                      </div>
                      <div className="font-body text-[11px] text-light-on-surface-variant mt-0.5">
                        Issued {cert.date}
                      </div>
                    </div>
                    <Download className="size-4 text-navy-action shrink-0" />
                  </button>
                ))}
              </div>
            )}

            {activeSection === 'credit' && (
              <div className="bg-light-surface rounded-2xl border border-light-outline-variant p-4 flex flex-col gap-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-title text-[14px] font-bold text-light-on-surface">
                    Net-30 Credit Line
                  </span>
                  <span className="rounded-full bg-brand-lime-soft px-2.5 py-0.5 font-label text-[11px] font-bold text-brand-lime-dark">
                    Approved
                  </span>
                </div>
                <div className="font-display text-[22px] font-extrabold text-navy-action tabular-nums">
                  $150,000.00 Limit
                </div>
                <p className="font-body text-[12px] text-light-on-surface-variant">
                  Available balance: $138,500.00 • ACH / Wire instructions attached to all commercial
                  invoices.
                </p>
              </div>
            )}

            {activeSection === 'addresses' && (
              <div className="flex flex-col gap-2.5">
                <div className="bg-light-surface rounded-2xl border-2 border-navy-action p-4 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-title text-[14px] font-bold">
                      Apex Petrochemical — Plant 4
                    </span>
                    <span className="font-label text-[11px] font-semibold text-navy-action">
                      Default
                    </span>
                  </div>
                  <p className="font-body text-[12px] text-light-on-surface-variant">
                    Receiving Gate B, 4800 Bayport Industrial Pkwy, Pasadena, TX 77507
                  </p>
                </div>
                <div className="bg-light-surface rounded-2xl border border-light-outline-variant p-4 space-y-1">
                  <span className="font-title text-[14px] font-bold">
                    Baton Rouge Processing Hub
                  </span>
                  <p className="font-body text-[12px] text-light-on-surface-variant">
                    1920 Riverview Refinery Rd, Baton Rouge, LA 70805
                  </p>
                </div>
              </div>
            )}

            {activeSection === 'support' && (
              <div className="bg-light-surface rounded-2xl border border-light-outline-variant p-4 flex flex-col gap-2.5">
                <h3 className="font-title text-[14px] font-bold text-light-on-surface">
                  24/7 Tactical Flow Engineering Desk
                </h3>
                <p className="font-body text-[12px] text-light-on-surface-variant">
                  Direct hotline for sizing verification, hazardous area approvals, and expedited
                  shutdown replacements.
                </p>
                <div className="rounded-xl border border-light-outline-variant bg-light-surface-container-low divide-y divide-light-outline-variant overflow-hidden">
                  <a
                    href="tel:+18005550194"
                    className="flex items-center gap-3 px-3.5 py-2.5 hover:bg-light-surface-container transition-colors"
                  >
                    <div className="w-8 h-8 rounded-lg bg-navy-tint text-navy-action flex items-center justify-center shrink-0">
                      <Phone className="size-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="block font-label text-[11px] font-semibold text-light-on-surface-variant">
                        Hotline
                      </span>
                      <span className="block font-mono text-[12px] font-semibold text-light-on-surface tabular-nums">
                        +1 (800) 555-0194
                      </span>
                    </div>
                  </a>
                  <a
                    href="mailto:engineering@tacticalflowmeter.com"
                    className="flex items-center gap-3 px-3.5 py-2.5 hover:bg-light-surface-container transition-colors"
                  >
                    <div className="w-8 h-8 rounded-lg bg-navy-tint text-navy-action flex items-center justify-center shrink-0">
                      <Mail className="size-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="block font-label text-[11px] font-semibold text-light-on-surface-variant">
                        Email
                      </span>
                      <span className="block font-mono text-[11.5px] sm:text-[12px] font-semibold text-navy-action break-all">
                        engineering@tacticalflowmeter.com
                      </span>
                    </div>
                  </a>
                </div>
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  )
}
