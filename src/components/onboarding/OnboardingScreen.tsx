import * as React from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Sparkles } from 'lucide-react'
import { CLIENT_INFO, GALLERY_ITEMS } from '@/data/fallingLeafData'
import { Badge } from '@/components/ui/badge'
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
    image: GALLERY_ITEMS[0].image,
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
      className="fixed inset-0 z-50 flex flex-col bg-background text-foreground"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between px-5 pt-4 pb-2">
        <div className="flex items-center gap-2">
          <img
            src={CLIENT_INFO.logoUrl}
            alt={`${CLIENT_INFO.name} logo`}
            className="h-7 w-7 rounded-lg border border-border bg-card object-contain p-0.5"
          />
          <span className="text-sm font-bold text-foreground">{CLIENT_INFO.name}</span>
        </div>

        <button
          type="button"
          onClick={() => handleFinish(false)}
          className="rounded-full px-3 py-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground cursor-pointer"
        >
          Skip
        </button>
      </div>

      {/* Visual Card & Controls */}
      <div className="flex flex-1 flex-col px-5 pb-6 pt-2 overflow-y-auto no-scrollbar">
        <div className="flex flex-1 flex-col items-center justify-center gap-5 py-4">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-border bg-muted shadow-md">
            <img
              src={currentSlide.image}
              alt={currentSlide.title}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-inverted/70 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-3">
              <Badge variant="accent" className="shadow-sm">
                <Sparkles className="h-3 w-3" />
                {currentSlide.badge}
              </Badge>
            </div>
          </div>

          <h2 className="text-center text-2xl font-bold tracking-tight text-foreground">
            {currentSlide.title}
          </h2>
        </div>

        <div className="space-y-5 pt-2">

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
                    ? 'w-7 bg-primary'
                    : 'w-2 bg-border hover:bg-muted-foreground/40',
                )}
              />
            ))}
          </div>

          {/* Action Buttons */}
          <div className="space-y-2.5">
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
    </div>
  )
}
