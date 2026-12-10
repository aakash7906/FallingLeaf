import * as React from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { DesktopDeviceFrame } from '@/components/layout/DesktopDeviceFrame'
import { MobileBottomNav } from '@/components/layout/MobileBottomNav'
import { Navbar } from '@/components/layout/Navbar'
import { OnboardingScreen } from '@/components/onboarding/OnboardingScreen'
import { SplashScreen } from '@/components/onboarding/SplashScreen'

type IntroStage = 'splash' | 'onboarding' | 'done'

export function Layout() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [introStage, setIntroStage] = React.useState<IntroStage>('splash')

  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  React.useEffect(() => {
    const timer = window.setTimeout(() => {
      setIntroStage('onboarding')
    }, 1500)

    return () => window.clearTimeout(timer)
  }, [])

  const handleOnboardingComplete = (goToQuote = false) => {
    setIntroStage('done')
    if (goToQuote) {
      navigate('/quote')
    } else if (pathname !== '/') {
      navigate('/')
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
        <footer className=" bg-secondary/50 px-4 py-7 pb-24 lg:pb-8">
        </footer>
        <MobileBottomNav />
      </div>
    </DesktopDeviceFrame>
  )
}
