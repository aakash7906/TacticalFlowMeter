import { useEffect, useMemo, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useNavigate, useParams } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import {
  INITIAL_CART,
  INITIAL_ORDERS,
  INITIAL_SAVED_CONFIGS,
  PRODUCTS,
  type CartItem,
  type FilterCategory,
  type OrderRecord,
  type Product,
  type SavedConfigRecord,
} from './data/catalog'
import { CartScreen } from './pages/CartPage'
import { CatalogScreen } from './pages/CatalogPage'
import { ConfiguratorScreen } from './pages/ConfiguratorPage'
import { HomeScreen } from './pages/HomePage'
import { ProductDetailScreen } from './pages/ProductDetailScreen'
import { ProfileScreen } from './pages/ProfileScreen'

function ProductDetailRoute({
  savedIds,
  onToggleSave,
  onAddToCart,
}: {
  savedIds: string[]
  onToggleSave: (productId: string) => void
  onAddToCart: (product: Product, qty: number) => void
}) {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const product = PRODUCTS.find((p) => p.id === id) ?? PRODUCTS[0]

  return (
    <ProductDetailScreen
      product={product}
      isSaved={savedIds.includes(product.id)}
      onBack={() => navigate(-1)}
      onToggleSave={onToggleSave}
      onAddToCart={onAddToCart}
    />
  )
}

function AppRoutes() {
  const navigate = useNavigate()

  const [showSplash, setShowSplash] = useState(true)
  const [showOnboarding, setShowOnboarding] = useState(true)

  const [activeCategory, setActiveCategory] = useState<FilterCategory>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [savedIds, setSavedIds] = useState<string[]>([PRODUCTS[0].id])
  const [cart, setCart] = useState<CartItem[]>(INITIAL_CART)
  const [orders, setOrders] = useState<OrderRecord[]>(INITIAL_ORDERS)
  const [savedConfigs, setSavedConfigs] =
    useState<SavedConfigRecord[]>(INITIAL_SAVED_CONFIGS)
  const [configPreset, setConfigPreset] = useState<SavedConfigRecord | null>(null)

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowSplash(false)
    }, 1500)
    return () => window.clearTimeout(timer)
  }, [])

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart],
  )

  const handleAddToCart = (product: Product, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === product.id)
      if (existing) {
        return prev.map((item) =>
          item.productId === product.id
            ? { ...item, qty: item.qty + qty }
            : item,
        )
      }
      return [
        ...prev,
        {
          id: `cart-${product.id}`,
          productId: product.id,
          name: product.shortName,
          subtitle: product.badgeSpec,
          price: product.price,
          qty,
          image: product.image,
          sku: product.sku,
        },
      ]
    })
  }

  const handleAddConfiguredToCart = (item: CartItem) => {
    setCart((prev) => [...prev, item])
    navigate('/cart')
  }

  const handleUpdateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + delta } : item,
        )
        .filter((item) => item.qty > 0),
    )
  }

  const handleRemoveItem = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id))
  }

  const handleToggleSave = (productId: string) => {
    setSavedIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId],
    )
  }

  const handleCompleteOrder = (paymentMethod: string, poNumber: string) => {
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0)
    const newOrder: OrderRecord = {
      id: poNumber || `TFM-${Math.floor(10000 + Math.random() * 90000)}`,
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      status: 'Processing',
      total,
      itemsCount: cartCount,
      summary: cart.map((c) => `${c.qty}x ${c.name}`).join(', '),
      paymentMethod,
    }
    setOrders((prev) => [newOrder, ...prev])
    setCart([])
    navigate('/profile')
  }

  const handleSaveConfiguration = (config: SavedConfigRecord) => {
    setSavedConfigs((prev) => [config, ...prev])
  }

  const handleOpenCatalog = (category?: FilterCategory) => {
    if (category) {
      setActiveCategory(category)
    }
    navigate('/catalog')
  }

  const handleOpenProduct = (productId: string) => {
    navigate(`/products/${productId}`)
  }

  const handleOpenConfigurator = () => {
    setConfigPreset(null)
    navigate('/configurator')
  }

  const handleOnboardingComplete = () => {
    setShowOnboarding(false)
    navigate('/', { replace: true })
  }

  return (
    <Routes>
      <Route
        element={
          <Layout
            cartCount={cartCount}
            showSplash={showSplash}
            showOnboarding={showOnboarding}
            onOnboardingComplete={handleOnboardingComplete}
          />
        }
      >
          <Route
            path="/"
            element={
              <HomeScreen
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                onSearchSubmit={() => navigate('/catalog')}
                onOpenCatalog={handleOpenCatalog}
                onOpenProduct={handleOpenProduct}
                onOpenConfigurator={handleOpenConfigurator}
                onOpenProfile={() => navigate('/profile')}
                onAddToCart={(product) => handleAddToCart(product, 1)}
              />
            }
          />
          <Route
            path="/catalog"
            element={
              <CatalogScreen
                mode="catalog"
                activeCategory={activeCategory}
                searchQuery={searchQuery}
                savedIds={savedIds}
                onCategoryChange={setActiveCategory}
                onSearchChange={setSearchQuery}
                onBack={() => navigate('/')}
                onOpenConfigurator={handleOpenConfigurator}
                onOpenProduct={handleOpenProduct}
                onAddToCart={(product) => handleAddToCart(product, 1)}
                onToggleSave={handleToggleSave}
                onSwitchToCatalog={() => navigate('/catalog')}
              />
            }
          />
          <Route path="/saved" element={<Navigate to="/profile" replace />} />
          <Route
            path="/products/:id"
            element={
              <ProductDetailRoute
                savedIds={savedIds}
                onToggleSave={handleToggleSave}
                onAddToCart={handleAddToCart}
              />
            }
          />
          <Route
            path="/configurator"
            element={
              <ConfiguratorScreen
                initialPreset={configPreset}
                onBack={() => navigate('/')}
                onAddConfiguredToCart={handleAddConfiguredToCart}
                onSaveConfiguration={handleSaveConfiguration}
              />
            }
          />
          <Route
            path="/cart"
            element={
              <CartScreen
                items={cart}
                onBack={() => navigate('/')}
                onUpdateQty={handleUpdateQty}
                onRemoveItem={handleRemoveItem}
                onBrowseCatalog={() => navigate('/catalog')}
                onCompleteOrder={handleCompleteOrder}
              />
            }
          />
          <Route
            path="/profile"
            element={
              <ProfileScreen
                orders={orders}
                savedConfigs={savedConfigs}
                savedIds={savedIds}
                onBack={() => navigate('/')}
                onLoadConfig={(config) => {
                  setConfigPreset(config)
                  navigate('/configurator')
                }}
                onOpenProduct={handleOpenProduct}
                onAddToCart={(product) => handleAddToCart(product, 1)}
                onToggleSave={handleToggleSave}
                onBrowseCatalog={() => navigate('/catalog')}
              />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
  )
}

export function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}

export default App
