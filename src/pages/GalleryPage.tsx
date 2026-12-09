import * as React from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Expand } from 'lucide-react'
import type { GalleryCategory, GalleryItem } from '@/types/landscape'
import { GALLERY_ITEMS } from '@/data/fallingLeafData'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { cn } from '@/lib/utils'

const GALLERY_TABS: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'residential', label: 'Photo Gallery Residential' },
  { id: 'commercial', label: 'Photo Gallery Commercial' },
  { id: 'design', label: 'Design Gallery' },
]

/**
 * Interactive Photo Gallery page matching Falling Leaf's Residential, Commercial, and Design galleries.
 */
export function GalleryPage() {
  const navigate = useNavigate()
  const [activeCategory, setActiveCategory] = React.useState<GalleryCategory>('all')
  const [selectedItem, setSelectedItem] = React.useState<GalleryItem | null>(null)

  const filteredItems = React.useMemo(() => {
    if (activeCategory === 'all') return GALLERY_ITEMS
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory)
  }, [activeCategory])

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <SectionHeader
        eyebrow="Portfolio"
        title="Photo Gallery"
        description="Tap any photo to inspect or request a similar project."
      />

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {GALLERY_TABS.map((tab) => {
          const active = activeCategory === tab.id
          const count =
            tab.id === 'all'
              ? GALLERY_ITEMS.length
              : GALLERY_ITEMS.filter((i) => i.category === tab.id).length
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveCategory(tab.id)}
              className={cn(
                'inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-colors cursor-pointer sm:text-sm',
                active
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-card text-foreground hover:bg-secondary',
              )}
            >
              <span>{tab.label}</span>
              <span
                className={cn(
                  'rounded-full px-2 py-0.5 text-[11px]',
                  active
                    ? 'bg-primary-foreground/20 text-primary-foreground'
                    : 'bg-secondary text-muted-foreground',
                )}
              >
                {count}
              </span>
            </button>
          )
        })}
      </div>

      {/* Responsive Photo Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelectedItem(item)}
            className="group overflow-hidden rounded-xl border border-border bg-card text-left transition-all duration-200 hover:border-primary/40 hover:shadow-md cursor-pointer"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-background/85 text-foreground opacity-90 shadow-xs transition-opacity group-hover:opacity-100">
                <Expand className="h-4 w-4" />
              </span>
            </div>
            <div className="space-y-1 p-4">
              <p className="text-xs font-medium text-accent">{item.categoryLabel}</p>
              <h3 className="text-base font-semibold text-foreground">{item.title}</h3>
              <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                {item.caption}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      <Dialog open={selectedItem !== null} onOpenChange={(open) => !open && setSelectedItem(null)}>
        {selectedItem && (
          <div>
            <div className="aspect-[4/3] w-full overflow-hidden bg-muted">
              <img
                src={selectedItem.image}
                alt={selectedItem.title}
                className="h-full w-full object-cover"
              />
            </div>
            <DialogContent className="space-y-4">
              <div className="space-y-1.5">
                <Badge variant="secondary">{selectedItem.categoryLabel}</Badge>
                <h3 className="text-xl font-bold text-foreground">{selectedItem.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {selectedItem.caption}
                </p>
              </div>
              <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
                <Button
                  className="w-full sm:w-auto"
                  onClick={() => {
                    const slug = selectedItem.relatedServiceSlug
                    setSelectedItem(null)
                    navigate(`/quote?service=${slug}`)
                  }}
                >
                  Request Similar Project
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  className="w-full sm:w-auto"
                  onClick={() => {
                    const slug = selectedItem.relatedServiceSlug
                    setSelectedItem(null)
                    navigate(`/services/${slug}`)
                  }}
                >
                  View Related Service
                </Button>
              </div>
            </DialogContent>
          </div>
        )}
      </Dialog>
    </div>
  )
}
