import * as React from 'react'
import { Search } from 'lucide-react'
import type { ServiceCategory } from '@/types/landscape'
import { FAQS, SERVICES } from '@/data/fallingLeafData'
import { Accordion, AccordionItem } from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { ServiceCard } from '@/components/shared/ServiceCard'
import { cn } from '@/lib/utils'

const CATEGORY_TABS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'residential', label: 'Residential' },
  { id: 'commercial', label: 'Commercial' },
  { id: 'design', label: 'Design, Hardscape & Lighting' },
]

/**
 * Services catalog page with search, category filters, and FAQ section.
 */
export function ServicesPage() {
  const [category, setCategory] = React.useState<ServiceCategory>('all')
  const [query, setQuery] = React.useState('')

  const filteredServices = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    return SERVICES.filter((service) => {
      const matchesCategory = category === 'all' || service.category === category
      const matchesQuery =
        !q ||
        service.title.toLowerCase().includes(q) ||
        service.tagline.toLowerCase().includes(q) ||
        service.description.toLowerCase().includes(q)
      return matchesCategory && matchesQuery
    })
  }, [category, query])

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-8 sm:px-6 sm:py-12">
      <SectionHeader
        eyebrow="Services"
        title="Landscape Services"
        description="Maintenance, design, stonework & evening lighting."
      />

      {/* Search & Category Filter */}
      <div className="space-y-4">
        <div className="relative max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search services (e.g., hardscape, uplighting, mulch)..."
            className="pl-10"
            aria-label="Search services"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORY_TABS.map((tab) => {
            const active = category === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategory(tab.id)}
                className={cn(
                  'rounded-full border px-4 py-2 text-xs font-medium transition-colors cursor-pointer sm:text-sm',
                  active
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-card text-foreground hover:bg-secondary',
                )}
              >
                {tab.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Services Grid or Empty State */}
      {filteredServices.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-border bg-card p-8 text-center space-y-3">
          <p className="text-base font-semibold text-foreground">No matching services found</p>
          <p className="text-sm text-muted-foreground">
            Try clearing your search or switching to another service category.
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setCategory('all')
              setQuery('')
            }}
          >
            Reset Filters
          </Button>
        </div>
      )}

      {/* FAQs */}
      <section className="space-y-4 pt-2">
        <SectionHeader eyebrow="FAQ" title="Common Questions" />
        <Accordion>
          {FAQS.map((faq) => (
            <AccordionItem key={faq.id} title={faq.question}>
              {faq.answer}
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </div>
  )
}
