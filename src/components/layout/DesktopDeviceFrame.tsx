import React, { useEffect, useMemo, useRef, useState } from 'react'

interface DesktopDeviceFrameProps {
  children: React.ReactNode
}

export const DesktopDeviceFrame: React.FC<DesktopDeviceFrameProps> = ({ children }) => {
  // 1. Detect if running inside an iframe (prevents infinite recursion)
  const isInsideIframe = typeof window !== 'undefined' && window.self !== window.top

  // 2. Track screen width (Mobile/Tablet < 768px vs Desktop >= 768px)
  const [isDesktop, setIsDesktop] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false
    return window.innerWidth >= 768
  })

  const [deviceScale, setDeviceScale] = useState<number>(0.9)
  const iframeRef = useRef<HTMLIFrameElement>(null)

  useEffect(() => {
    const handleResize = () => {
      const desktop = window.innerWidth >= 768
      setIsDesktop(desktop)

      // Auto-fit device scale (max 0.90) to keep the frame slightly more compact
      // while preserving the exact 393x852 internal iframe viewport.
      if (desktop) {
        const availableHeight = window.innerHeight - 48
        const availableWidth = window.innerWidth - 32
        const deviceHeight = 860
        const deviceWidth = 405
        const maxScale = 0.9
        const scale = Math.max(
          0.65,
          Math.min(maxScale, availableHeight / deviceHeight, availableWidth / deviceWidth),
        )
        setDeviceScale(Number(scale.toFixed(2)))
      }
    }

    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // 3. Bi-Directional History & Popstate Sync: Desktop browser Back/Forward navigates the iframe
  useEffect(() => {
    if (isInsideIframe || !isDesktop) return

    const handlePopState = () => {
      if (iframeRef.current && iframeRef.current.contentWindow) {
        try {
          iframeRef.current.contentWindow.location.replace(window.location.href)
        } catch {
          // Cross-origin fallback
        }
      }
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [isInsideIframe, isDesktop])

  // Initial path for iframe source (computed once on mount, preserving query params)
  const initialPath = useMemo(() => {
    if (typeof window === 'undefined') return '/'
    return `${window.location.pathname}${window.location.search}`
  }, [])

  // If on actual mobile device (< 768px) OR already running inside the iframe:
  // Render children directly in 100% native full-screen mobile mode with zero frame overhead!
  if (isInsideIframe || !isDesktop) {
    return <>{children}</>
  }

  return (
    <div className="min-h-screen h-screen w-full flex items-center justify-center overflow-hidden relative select-none bg-slate-100">
      {/* Centered Device Container with Dynamic Fit Scale */}
      <div
        className="relative transition-transform duration-300 origin-center"
        style={{ transform: `scale(${deviceScale})` }}
      >
        {/* Sleek iPhone Frame with balanced bezel & slightly sharper corners */}
        <div className="relative w-[393px] h-[852px] bg-inverted rounded-[38px] p-[5px] shadow-[0_25px_60px_-12px_rgba(0,0,0,0.36),0_8px_20px_-4px_rgba(0,0,0,0.18)] border border-border">
          {/* Inner Display Screen Area */}
          <div className="relative w-full h-full bg-background rounded-[33px] overflow-hidden shadow-inner flex flex-col">
            {/* The Isolated Viewport <iframe> with standard iPhone viewport */}
            <iframe
              ref={iframeRef}
              src={initialPath}
              title="Falling Leaf Mobile Viewport"
              className="w-full h-full border-0 select-auto bg-background no-scrollbar"
              style={{
                scrollbarWidth: 'none',
                msOverflowStyle: 'none',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
