import * as React from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { CLIENT_INFO, GALLERY_ITEMS } from '@/data/fallingLeafData'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface OnboardingSlide {
  badge: string
  title: string
  image: string
}

const SLIDES: OnboardingSlide[] = [
  {
    badge: '25+ Years Experience',
    title: 'Residential & Commercial Care',
    image: CLIENT_INFO.heroImageUrl,
  },
  {
    badge: 'Design • Stone • Lighting',
    title: 'Landscapes Built to Last',
    image: GALLERY_ITEMS[12].image,
  },
  {
    badge: 'Simple 4-Step Estimate',
    title: 'Get a Custom Yard Quote',
    image: '/images/onboarding-front-walk-hd.jpg',
  },
]

interface OnboardingScreenProps {
  onComplete?: (goToQuote?: boolean) => void
}

/**
 * 3-slide mobile-first Onboarding Screen with Skip, progress dots, and quote CTA.
 */
export function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const navigate = useNavigate()
  const [slideIndex, setSlideIndex] = React.useState(0)

  const currentSlide = SLIDES[slideIndex]
  const isLastSlide = slideIndex === SLIDES.length - 1

  const handleFinish = (goToQuote = false) => {
    if (onComplete) {
      onComplete(goToQuote)
    } else {
      navigate(goToQuote ? '/quote' : '/')
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to Falling Leaf"
      className="fixed inset-0 z-50 flex flex-col overflow-hidden bg-black text-white"
    >
      {/* Full-Screen Background Image & Gradient Overlay */}
      <img
        src={currentSlide.image}
        alt={currentSlide.title}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/65" />

      {/* Top Bar */}
      <div className="relative z-10 flex items-center justify-between px-5 pt-4 pb-2">
        <div className="flex items-center gap-2">
          <img
            src={CLIENT_INFO.logoUrl}
            alt={`${CLIENT_INFO.name} logo`}
            className="h-7 w-7 rounded-lg border border-white/20 bg-white/90 object-contain p-0.5"
          />
          <span className="text-sm font-bold text-white drop-shadow-sm">{CLIENT_INFO.name}</span>
        </div>

        <button
          type="button"
          onClick={() => handleFinish(false)}
          className="rounded-full px-3 py-1.5 text-xs font-semibold text-white/85 transition-colors hover:bg-white/15 hover:text-white cursor-pointer"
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
                  ? 'w-7 bg-white'
                  : 'w-2 bg-white/40 hover:bg-white/70',
              )}
            />
          ))}
        </div>

        <div className="flex flex-col items-center gap-2.5 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-white drop-shadow-sm">
            {currentSlide.title}
          </h2>
        </div>

        {/* Action Buttons */}
        <div className="w-full pt-1">
          {isLastSlide ? (
            <Button size="lg" className="w-full" onClick={() => handleFinish(false)}>
              Explore App
              <ArrowRight className="h-4 w-4" />
            </Button>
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
  )
}
