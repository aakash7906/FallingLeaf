import * as React from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CheckCircle2, Phone } from 'lucide-react'
import { CLIENT_INFO, GALLERY_ITEMS, SERVICES } from '@/data/fallingLeafData'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'

/**
 * Detailed service page with interactive scope/option selection feeding into the quote workflow.
 */
export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()

  const service = SERVICES.find((item) => item.slug === slug)
  const [selectedOptionId, setSelectedOptionId] = React.useState<string>('')

  if (!service) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center space-y-4">
        <h1 className="text-2xl font-bold text-foreground">Service Not Found</h1>
        <p className="text-sm text-muted-foreground">
          The service you are looking for is not available or may have moved.
        </p>
        <Link to="/services">
          <Button>Back to All Services</Button>
        </Link>
      </div>
    )
  }

  const effectiveOptionId =
    selectedOptionId && service.options.some((opt) => opt.id === selectedOptionId)
      ? selectedOptionId
      : (service.options[0]?.id ?? '')

  const selectedOption = service.options.find((opt) => opt.id === effectiveOptionId)
  const relatedPhotos = GALLERY_ITEMS.filter((item) => item.relatedServiceSlug === service.slug)

  const handleRequestQuote = () => {
    const params = new URLSearchParams({
      service: service.slug,
    })
    if (selectedOption) {
      params.set('option', selectedOption.label)
    }
    navigate(`/quote?${params.toString()}`)
  }

  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-6 sm:px-6 sm:py-10">
      <Link
        to="/services"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Services
      </Link>

      {/* Hero Split */}
      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        <div className="overflow-hidden rounded-2xl border border-border bg-muted lg:col-span-6">
          <img
            src={service.image}
            alt={service.title}
            className="aspect-[4/3] w-full object-cover"
          />
        </div>

        <div className="space-y-4 lg:col-span-6">
          <Badge variant="secondary">{service.audience}</Badge>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {service.title}
          </h1>
          <p className="text-sm font-medium text-accent sm:text-base">{service.tagline}</p>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            {service.description}
          </p>

          <div className="space-y-2 pt-2">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              What’s Included
            </h2>
            <ul className="space-y-2">
              {service.highlights.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-foreground">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Interactive Option Selector */}
      <Card className="bg-secondary/40">
        <CardContent className="space-y-5 p-5 sm:p-6">
          <div className="space-y-1">
            <h2 className="text-lg font-semibold text-foreground">Choose a Service Scope</h2>
            <p className="text-sm text-muted-foreground">
              Select the option that best matches your property to pre-fill your quote request.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {service.options.map((option) => {
              const active = option.id === effectiveOptionId
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setSelectedOptionId(option.id)}
                  className={cn(
                    'flex flex-col items-start gap-1.5 rounded-xl border p-4 text-left transition-all cursor-pointer',
                    active
                      ? 'border-primary bg-card ring-2 ring-primary/25 shadow-xs'
                      : 'border-border bg-card/70 hover:bg-card',
                  )}
                >
                  <span className="text-sm font-semibold text-foreground">{option.label}</span>
                  <span className="text-xs leading-relaxed text-muted-foreground">
                    {option.description}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-muted-foreground">
              Selected:{' '}
              <span className="font-semibold text-foreground">
                {selectedOption?.label ?? service.title}
              </span>
            </p>
            <div className="flex flex-col gap-2.5 sm:flex-row">
              <a href={CLIENT_INFO.phoneHref}>
                <Button variant="outline" className="w-full sm:w-auto">
                  <Phone className="h-4 w-4" />
                  Call {CLIENT_INFO.phone}
                </Button>
              </a>
              <Button onClick={handleRequestQuote} className="w-full sm:w-auto">
                Request Quote for This Scope
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Related Gallery Photos */}
      {relatedPhotos.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-foreground">Related Project Photos</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {relatedPhotos.map((photo) => (
              <div
                key={photo.id}
                className="overflow-hidden rounded-xl border border-border bg-card"
              >
                <img
                  src={photo.image}
                  alt={photo.title}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="p-3.5 space-y-1">
                  <p className="text-sm font-semibold text-foreground">{photo.title}</p>
                  <p className="text-xs text-muted-foreground">{photo.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
