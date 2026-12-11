import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { DesktopDeviceFrame } from '@/components/layout/DesktopDeviceFrame'
import { BottomTabar } from '@/components/layout/BottomTabar'
import { OnboardingScreen } from '@/components/onboarding/OnboardingScreen'
import { SplashScreen } from '@/components/onboarding/SplashScreen'

interface LayoutProps {
  cartCount?: number
  showSplash?: boolean
  showOnboarding?: boolean
  onOnboardingComplete?: (goToQuote?: boolean) => void
}

export function Layout({
  cartCount = 0,
  showSplash = false,
  showOnboarding = false,
  onOnboardingComplete,
}: LayoutProps) {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return (
    <DesktopDeviceFrame>
      {showSplash ? (
        <SplashScreen />
      ) : showOnboarding ? (
        <OnboardingScreen onComplete={onOnboardingComplete} />
      ) : (
        <div className="flex min-h-screen flex-col bg-background text-foreground">
          <main className="flex-1 pb-24">
            <Outlet />
          </main>
          <BottomTabar cartCount={cartCount} />
        </div>
      )}
    </DesktopDeviceFrame>
  )
}
