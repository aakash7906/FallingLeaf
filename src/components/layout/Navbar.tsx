import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { ArrowLeft, User } from 'lucide-react'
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
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const isProfilePage = pathname === '/profile'

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur-md">
      {isProfilePage ? (
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate(-1)}
              aria-label="Go back"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-secondary cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <span className="text-base font-bold text-foreground">My Profile</span>
          </div>

          <div className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-primary/40 bg-secondary text-primary">
            <User className="h-4.5 w-4.5" />
          </div>
        </div>
      ) : (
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
                {CLIENT_INFO.region}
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
            <Link
              to="/profile"
              aria-label="My Profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-secondary/60 text-foreground transition-colors hover:bg-secondary"
            >
              <User className="h-4 w-4 text-primary" />
            </Link>

            <Link to="/quote" className="hidden sm:inline-flex">
              <Button size="sm" className="px-4">
                Get a Quote
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
