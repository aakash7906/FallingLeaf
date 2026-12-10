import * as React from 'react'
import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

interface DropdownContextValue {
  open: boolean
  setOpen: React.Dispatch<React.SetStateAction<boolean>>
}

const DropdownContext = React.createContext<DropdownContextValue | null>(null)

function useDropdown() {
  const ctx = React.useContext(DropdownContext)
  if (!ctx) throw new Error('DropdownMenu components must be used within DropdownMenu')
  return ctx
}

function DropdownMenu({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false)
  const containerRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    if (!open) return
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [open])

  return (
    <DropdownContext.Provider value={{ open, setOpen }}>
      <div ref={containerRef} className="relative inline-block w-full sm:w-auto">
        {children}
      </div>
    </DropdownContext.Provider>
  )
}

function DropdownMenuTrigger({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  const { open, setOpen } = useDropdown()
  return (
    <button
      type="button"
      aria-expanded={open}
      aria-haspopup="menu"
      onClick={() => setOpen((prev) => !prev)}
      className={cn(
        'inline-flex h-11 w-full items-center justify-between gap-2 rounded-xl border border-input bg-card px-4 text-sm font-medium text-foreground shadow-2xs transition-colors hover:bg-secondary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer sm:w-64',
        className,
      )}
    >
      {children}
    </button>
  )
}

function DropdownMenuContent({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  const { open } = useDropdown()
  if (!open) return null

  return (
    <div
      role="menu"
      className={cn(
        'absolute left-0 z-30 mt-1.5 w-full min-w-[220px] rounded-xl border border-border bg-popover p-1.5 text-popover-foreground shadow-lg',
        className,
      )}
    >
      {children}
    </div>
  )
}

function DropdownMenuItem({
  children,
  selected = false,
  onSelect,
  className,
}: {
  children: React.ReactNode
  selected?: boolean
  onSelect: () => void
  className?: string
}) {
  const { setOpen } = useDropdown()
  return (
    <button
      type="button"
      role="menuitemradio"
      aria-checked={selected}
      onClick={() => {
        onSelect()
        setOpen(false)
      }}
      className={cn(
        'flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors cursor-pointer',
        selected
          ? 'bg-secondary font-semibold text-primary'
          : 'text-popover-foreground hover:bg-secondary/60',
        className,
      )}
    >
      <span className="flex flex-1 items-center justify-between gap-2">{children}</span>
      {selected && <Check className="h-4 w-4 shrink-0 text-primary" />}
    </button>
  )
}

export { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger }
