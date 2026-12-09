import * as React from 'react'
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Leaf } from 'lucide-react'
import { CLIENT_INFO } from '@/data/fallingLeafData'
import { DesktopDeviceFrame } from '@/components/layout/DesktopDeviceFrame'
import { MobileBottomNav } from '@/components/layout/MobileBottomNav'
import { Navbar } from '@/components/layout/Navbar'
import { OnboardingScreen } from '@/components/onboarding/OnboardingScreen'
import { SplashScreen } from '@/components/onboarding/SplashScreen'

const CURRENT_YEAR = new Date().getFullYear()
const ONBOARDING_STORAGE_KEY = 'fallingleaf_onboarding_seen_session'

type IntroStage = 'splash' | 'onboarding' | 'done'

export function Layout() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [introStage, setIntroStage] = React.useState<IntroStage>('splash')

  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  React.useEffect(() => {
    const forceOnboarding =
      typeof window !== 'undefined' &&
      new URLSearchParams(window.location.search).get('onboarding') === '1'
    const alreadyDone =
      typeof window !== 'undefined' && sessionStorage.getItem(ONBOARDING_STORAGE_KEY) === 'true'

    const timer = window.setTimeout(() => {
      if (alreadyDone && !forceOnboarding) {
        setIntroStage('done')
      } else {
        setIntroStage('onboarding')
      }
    }, 1500)

    return () => window.clearTimeout(timer)
  }, [])

  const handleOnboardingComplete = (goToQuote = false) => {
    try {
      sessionStorage.setItem(ONBOARDING_STORAGE_KEY, 'true')
    } catch {
      // Ignore storage errors in restricted environments
    }
    setIntroStage('done')
    if (goToQuote) {
      navigate('/quote')
    }
  }

  return (
    <DesktopDeviceFrame>
      <div className="flex min-h-screen flex-col bg-background text-foreground">
        {introStage === 'splash' && <SplashScreen />}
        {introStage === 'onboarding' && (
          <OnboardingScreen onComplete={handleOnboardingComplete} />
        )}
        <Navbar />
        <main className="flex-1">
          <Outlet />
        </main>
        <footer className="border-t border-border bg-secondary/50 px-4 py-7 pb-24 lg:pb-8">
          <div className="mx-auto max-w-6xl space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <img
                  src={CLIENT_INFO.logoUrl}
                  alt={`${CLIENT_INFO.name} logo`}
                  className="h-8 w-8 rounded-lg border border-border bg-card object-contain p-0.5"
                />
                <div>
                  <p className="text-sm font-semibold text-foreground">{CLIENT_INFO.name}</p>
                  <p className="text-[11px] text-muted-foreground">{CLIENT_INFO.subtitle}</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                <Leaf className="h-3.5 w-3.5 text-primary" />
                <span>Licensed & Insured</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
              <Link to="/about" className="hover:text-primary transition-colors">
                About Us
              </Link>
              <Link to="/services" className="hover:text-primary transition-colors">
                Services
              </Link>
              <Link to="/gallery" className="hover:text-primary transition-colors">
                Photo Gallery
              </Link>
              <Link to="/quote" className="hover:text-primary transition-colors">
                Get a Quote
              </Link>
              <Link to="/contact" className="hover:text-primary transition-colors">
                Contact
              </Link>
              <Link to="/onboarding" className="hover:text-primary transition-colors">
                App Tour
              </Link>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 text-[11px] text-muted-foreground">
              <p>Copyright © {CURRENT_YEAR} Falling Leaf</p>
              <div className="flex items-center gap-3">
                <a href={CLIENT_INFO.phoneHref} className="hover:text-primary">
                  {CLIENT_INFO.phone}
                </a>
                <a href={CLIENT_INFO.emailHref} className="hover:text-primary">
                  {CLIENT_INFO.email}
                </a>
              </div>
            </div>
          </div>
        </footer>
        <MobileBottomNav />
      </div>
    </DesktopDeviceFrame>
  )
}
