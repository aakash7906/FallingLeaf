import { Link, NavLink } from 'react-router-dom'
import { Phone } from 'lucide-react'
import { CLIENT_INFO } from '@/data/fallingLeafData'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
] as const

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        <Link
          to="/"
          className="flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring min-w-0"
        >
          <img
            src={CLIENT_INFO.logoUrl}
            alt={`${CLIENT_INFO.name} logo`}
            className="h-9 w-9 shrink-0 rounded-lg border border-border bg-background object-contain p-0.5"
          />
          <div className="min-w-0 leading-tight">
            <span className="block truncate text-base font-bold tracking-tight text-foreground sm:text-lg">
              {CLIENT_INFO.name}
            </span>
            <span className="block truncate text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              {CLIENT_INFO.region} • {CLIENT_INFO.experienceYears} Yrs
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-5 lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                cn(
                  'text-sm font-semibold transition-colors hover:text-primary',
                  isActive ? 'text-primary' : 'text-foreground',
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={CLIENT_INFO.phoneHref}
            aria-label={`Call ${CLIENT_INFO.phone}`}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-secondary/60 px-2.5 text-xs font-semibold text-foreground transition-colors hover:bg-secondary sm:px-3"
          >
            <Phone className="h-3.5 w-3.5 text-primary" />
            <span className="hidden sm:inline">{CLIENT_INFO.phone}</span>
          </a>

          <Link to="/quote" className="hidden sm:inline-flex">
            <Button size="sm" className="px-4">
              Get a Quote
            </Button>
          </Link>
        </div>
      </div>
    </header>
  )
}
