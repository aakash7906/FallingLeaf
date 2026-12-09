import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import type { ServiceItem } from '@/types/landscape'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'

interface ServiceCardProps {
  service: ServiceItem
}

/**
 * Reusable mobile-friendly service card linking to its detail page.
 */
export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <Card className="group flex flex-col overflow-hidden transition-all duration-200 hover:border-primary/40 hover:shadow-md">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
        <img
          src={service.image}
          alt={service.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3">
          <Badge variant="secondary" className="bg-background/90 backdrop-blur-xs text-foreground">
            {service.audience}
          </Badge>
        </div>
      </div>

      <CardHeader className="pb-2">
        <CardTitle className="text-base sm:text-lg">{service.title}</CardTitle>
      </CardHeader>

      <CardContent className="flex-1 pb-4">
        <p className="text-sm leading-relaxed text-muted-foreground">{service.tagline}</p>
      </CardContent>

      <CardFooter className="pt-0">
        <Link
          to={`/services/${service.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
        >
          <span>Explore Service</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </CardFooter>
    </Card>
  )
}
