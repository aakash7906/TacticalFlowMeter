import { NavLink, useLocation } from 'react-router-dom'
import { Home, ShoppingBag, ShoppingCart, User, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface NavDockItem {
  to: string
  label: string
  icon: LucideIcon
  end?: boolean
  badge?: number
}

interface BottomTabarProps {
  cartCount?: number
  className?: string
}

/** Smoothly animated curved-notch bottom navigation bar with a floating active icon circle. */
export function BottomTabar({ cartCount = 0, className }: BottomTabarProps) {
  const { pathname } = useLocation()

  const items: readonly NavDockItem[] = [
    { to: '/', label: 'Home', icon: Home, end: true },
    { to: '/catalog', label: 'Products', icon: ShoppingBag },
    { to: '/cart', label: 'Cart', icon: ShoppingCart, badge: cartCount },
    { to: '/profile', label: 'Profile', icon: User },
  ]

  const matchedIndex = items.findIndex((item) => {
    if (item.end) return pathname === item.to
    if (item.to === '/catalog' && pathname.startsWith('/products/')) return true
    if (item.to === '/profile' && pathname === '/saved') return true
    return pathname === item.to || pathname.startsWith(`${item.to}/`)
  })
  const hasActiveTab = matchedIndex !== -1
  const activeIndex = hasActiveTab ? matchedIndex : 0

  const colPercent = 100 / items.length
  const centerPercent = (activeIndex + 0.5) * colPercent
  const svgTranslatePercent = (centerPercent - 50) / 2
  const ActiveIcon = items[activeIndex]?.icon

  return (
    <div
      className={cn(
        'pointer-events-none fixed inset-x-0 bottom-0 z-40 px-3 pb-2.5',
        className,
      )}
    >
      <nav
        aria-label="Primary Navigation"
        className="pointer-events-auto relative mx-auto h-16 max-w-md drop-shadow-[0_-4px_18px_rgba(15,23,42,0.12)]"
      >
        {/* Sliding Curved-Notch Background */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl border border-border/60">
          {hasActiveTab ? (
            <div
              style={{ transform: `translateX(${svgTranslatePercent}%)` }}
              className="absolute inset-y-0 -left-1/2 w-[200%] transition-transform duration-300 ease-out"
            >
              <svg
                viewBox="0 0 800 64"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="h-full w-full"
              >
                <path
                  d="M 0,0 L 346,0 C 366,0 366,38 400,38 C 434,38 434,0 454,0 L 800,0 L 800,64 L 0,64 Z"
                  fill="var(--accent)"
                />
              </svg>
            </div>
          ) : (
            <div className="h-full w-full bg-accent" />
          )}
        </div>

        {/* Floating Active Circle */}
        {hasActiveTab && ActiveIcon && (
          <div
            style={{ left: `${centerPercent}%` }}
            className="pointer-events-none absolute -top-3.5 z-10 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border border-border bg-card text-primary shadow-[0_6px_18px_rgba(15,23,42,0.16)] transition-all duration-300 ease-out"
          >
            <ActiveIcon className="h-5 w-5 translate-y-0.5 transition-transform duration-200" />
          </div>
        )}

        {/* Fixed 4-Column Tab Items */}
        <div className="relative z-10 grid h-full grid-cols-4">
          {items.map(({ to, label, icon: Icon, end, badge }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              aria-label={label}
              className={({ isActive }) => {
                const active =
                  isActive ||
                  (to === '/catalog' && pathname.startsWith('/products/')) ||
                  (to === '/profile' && pathname === '/saved')
                return cn(
                  'relative flex flex-col items-center justify-end gap-1 pb-2 text-[10px] transition-colors focus:outline-none focus-visible:outline-none',
                  active
                    ? 'font-bold text-primary'
                    : 'font-medium text-accent-foreground/75 hover:text-accent-foreground',
                )
              }}
            >
              {({ isActive }) => {
                const active =
                  isActive ||
                  (to === '/catalog' && pathname.startsWith('/products/')) ||
                  (to === '/profile' && pathname === '/saved')
                return (
                  <>
                    <div className="relative">
                      <Icon
                        className={cn(
                          'h-4.5 w-4.5 shrink-0 transition-all duration-200',
                          active ? 'translate-y-2 opacity-0' : 'translate-y-0 opacity-100',
                        )}
                      />
                      {typeof badge === 'number' && badge > 0 && !active && (
                        <span className="absolute -top-1.5 -right-2.5 min-w-4 h-4 px-1 rounded-full bg-primary text-primary-foreground text-[10px] font-semibold leading-none flex items-center justify-center tabular-nums">
                          {badge}
                        </span>
                      )}
                    </div>
                    <span className="leading-none">{label}</span>
                  </>
                )
              }}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  )
}
