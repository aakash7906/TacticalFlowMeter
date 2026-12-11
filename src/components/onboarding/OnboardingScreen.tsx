import * as React from 'react'
import { ArrowRight, Gauge } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PRODUCTS } from '@/data/catalog'
import { cn } from '@/lib/utils'

interface OnboardingSlide {
  badge: string;
  title: string;
  image: string;
}

const SLIDES: OnboardingSlide[] = [
  {
    badge: 'Salinas, CA • Industrial Flow',
    title: 'Precision Flow Instrumentation',
    image: PRODUCTS[0].image,
  },
  {
    badge: 'Gas • Liquid • Ultrasonic • Valves',
    title: 'NIST-Traceable Calibration Lab',
    image: PRODUCTS[1].image,
  },
  {
    badge: '4-Step Sizing & Quote',
    title: 'Configure & Request a Quote',
    image: PRODUCTS[2].image,
  },
];

interface OnboardingScreenProps {
  onComplete?: (goToQuote?: boolean) => void;
}

/**
 * 3-slide mobile-first Onboarding Screen with Skip, progress dots, and quote CTA.
 */
export function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [slideIndex, setSlideIndex] = React.useState(0)

  const currentSlide = SLIDES[slideIndex]
  const isLastSlide = slideIndex === SLIDES.length - 1

  const handleFinish = (goToQuote = false) => {
    onComplete?.(goToQuote)
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to Tactical Flow Meter"
      className="fixed inset-0 z-50 flex flex-col overflow-hidden bg-slate-50 text-slate-900"
    >
      {/* Full-Screen Product Visual & Subtle Light Gradient Overlay */}
      <div className="absolute inset-0 flex items-center justify-center bg-white p-10">
        <img
          src={currentSlide.image}
          alt={currentSlide.title}
          className="max-h-[55vh] w-full object-contain"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-slate-100/70 via-transparent to-slate-100/95" />

      {/* Top Bar */}
      <div className="relative z-10 flex items-center justify-between px-5 pt-4 pb-2">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-border bg-card p-0.5">
            <Gauge className="h-4 w-4 text-primary" />
          </div>
          <span className="text-sm font-bold text-slate-900">
            Tactical Flow Meter
          </span>
        </div>

        <button
          type="button"
          onClick={() => handleFinish(false)}
          className="rounded-full px-3 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-200/70 hover:text-slate-900 cursor-pointer"
        >
          Skip
        </button>
      </div>

      {/* Bottom Content & Controls */}
      <div className="relative z-10 mt-auto flex flex-col items-center space-y-5 px-5 pb-8 pt-6">
        {/* Progress Dots */}
        <div className="flex items-center justify-center gap-2" aria-label="Onboarding progress">
          {SLIDES.map((slide, idx) => (
            <button
              key={slide.title}
              type="button"
              aria-label={`Go to slide ${idx + 1}`}
              onClick={() => setSlideIndex(idx)}
              className={cn(
                'h-2 rounded-full transition-all duration-200 cursor-pointer',
                idx === slideIndex
                  ? 'w-7 bg-inverted-foreground'
                  : 'w-2 bg-inverted-foreground/40 hover:bg-inverted-foreground/70',
              )}
            />
          ))}
        </div>

        <div className="flex flex-col items-center gap-1.5 text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">
            {currentSlide.badge}
          </span>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            {currentSlide.title}
          </h2>
        </div>

        {/* Action Buttons */}
        <div className="flex w-full flex-col gap-2.5 pt-1">
          {isLastSlide ? (
            <>
              <Button size="lg" className="w-full" onClick={() => handleFinish(false)}>
                Continue
                <ArrowRight className="h-4 w-4" />
              </Button>
            </>
          ) : (
            <Button
              size="lg"
              className="w-full"
              onClick={() => setSlideIndex((prev) => prev + 1)}
            >
              Next
              <ArrowRight className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
