import { Leaf } from 'lucide-react'
import { CLIENT_INFO } from '@/data/fallingLeafData'

/**
 * Full-screen mobile Splash Screen shown briefly on initial app launch.
 */
export function SplashScreen() {
  return (
    <div
      role="status"
      aria-label="Loading Falling Leaf"
      className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-inverted px-6 py-12 text-inverted-foreground"
    >
      <div className="h-6" />

      <div className="flex flex-col items-center gap-4 text-center">
        <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl border border-inverted-foreground/15 bg-card p-3 shadow-xl">
          <img
            src={CLIENT_INFO.logoUrl}
            alt={`${CLIENT_INFO.name} logo`}
            className="h-full w-full object-contain"
          />
        </div>

        <div className="space-y-1.5">
          <h1 className="text-3xl font-bold tracking-tight text-inverted-foreground">
            {CLIENT_INFO.name}
          </h1>
          <p className="text-xs font-medium uppercase tracking-widest text-inverted-foreground/75">
            Landscape • Hardscape • Uplighting
          </p>
        </div>
      </div>

      <div className="flex w-full max-w-[200px] flex-col items-center gap-3">
        <div className="h-1 w-full overflow-hidden rounded-full bg-inverted-foreground/15">
          <div className="h-full w-2/3 animate-pulse rounded-full bg-accent" />
        </div>
        <p className="inline-flex items-center gap-1.5 text-[11px] font-medium text-inverted-foreground/65">
          <Leaf className="h-3.5 w-3.5 text-primary" />
          {CLIENT_INFO.region} • {CLIENT_INFO.experienceYears} Years
        </p>
      </div>
    </div>
  )
}
