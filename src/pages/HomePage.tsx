import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Layers,
  Lightbulb,
  Phone,
  ShieldCheck,
  Sparkles,
  Trees,
} from 'lucide-react'
import { CLIENT_INFO, FAQS, GALLERY_ITEMS, SERVICES } from '@/data/fallingLeafData'
import { Accordion, AccordionItem } from '@/components/ui/accordion'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { ServiceCard } from '@/components/shared/ServiceCard'

const SPECIALTIES = [
  {
    title: 'Landscape',
    description: 'Native & ornamental design',
    icon: Trees,
    to: '/services/landscape-design',
  },
  {
    title: 'Hardscape',
    description: 'Stone walls & walkways',
    icon: Layers,
    to: '/services/hardscapes',
  },
  {
    title: 'Uplighting',
    description: 'Evening accent lighting',
    icon: Lightbulb,
    to: '/services/uplighting',
  },
  {
    title: 'Maintenance',
    description: 'Year-round yard care',
    icon: Sparkles,
    to: '/services/residential-maintenance',
  },
]

/**
 * Mobile-first Home page showcasing Falling Leaf's brand, core services, and gallery.
 */
export function HomePage() {
  const featuredServices = SERVICES.slice(0, 4)
  const featuredGallery = GALLERY_ITEMS.slice(0, 4)

  return (
    <div className="space-y-10 pb-8">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border bg-inverted text-inverted-foreground">
        <img
          src={CLIENT_INFO.heroImageUrl}
          alt="Falling Leaf landscaped residential property"
          className="absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-inverted/90 via-inverted/55 to-inverted/30" />
        <div className="relative mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
          <div className="max-w-2xl space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent" className="px-3 py-1 text-xs">
                {CLIENT_INFO.subtitle}
              </Badge>
              <Badge
                variant="outline"
                className="border-inverted-foreground/30 bg-inverted/60 text-inverted-foreground"
              >
                {CLIENT_INFO.experienceYears} Years
              </Badge>
            </div>

            <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
              {CLIENT_INFO.tagline}
            </h1>

            <p className="text-sm text-inverted-foreground/85 sm:text-base">
              Landscape, Hardscape & Uplighting across {CLIENT_INFO.region}.
            </p>

            <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:items-center">
              <Link to="/quote" className="w-full sm:w-auto">
                <Button size="lg" variant="accent" className="w-full sm:w-auto">
                  Request a Quote
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <a href={CLIENT_INFO.phoneHref} className="w-full sm:w-auto">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full border-inverted-foreground/30 bg-inverted/60 text-inverted-foreground hover:bg-inverted/80 hover:text-inverted-foreground sm:w-auto"
                >
                  <Phone className="h-4 w-4" />
                  {CLIENT_INFO.phone}
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Core Specialties Strip */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {SPECIALTIES.map((item) => {
            const Icon = item.icon
            return (
              <Link key={item.title} to={item.to} className="group">
                <Card className="h-full transition-all duration-150 hover:border-primary/40 hover:shadow-sm">
                  <CardContent className="flex flex-col gap-2 p-4">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <h3 className="text-sm font-semibold text-foreground">{item.title}</h3>
                    <p className="text-xs text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Featured Services */}
      <section className="mx-auto max-w-6xl space-y-5 px-4 sm:px-6">
        <div className="flex items-end justify-between gap-3">
          <SectionHeader eyebrow="Services" title="What We Do" />
          <Link to="/services" className="shrink-0">
            <Button variant="outline" size="sm">
              All
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featuredServices.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </section>

      {/* About Highlight */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <Card className="overflow-hidden bg-secondary/60">
          <div className="grid items-center gap-5 p-5 sm:p-8 lg:grid-cols-12">
            <div className="space-y-3.5 lg:col-span-7">
              <Badge variant="default">About Us</Badge>
              <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                Experienced & Creative Landscape
              </h2>
              <p className="text-sm text-muted-foreground">{CLIENT_INFO.experienceCopy}</p>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <div className="flex items-center gap-1.5 text-xs font-medium text-foreground">
                  <Award className="h-4 w-4 shrink-0 text-primary" />
                  <span>25+ Years</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-medium text-foreground">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-primary" />
                  <span>Licensed & Insured</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-medium text-foreground">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                  <span>Horticultural Team</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-medium text-foreground">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                  <span>Native Plant Mix</span>
                </div>
              </div>

              <div className="pt-1">
                <Link to="/about">
                  <Button variant="outline" size="sm">
                    About Falling Leaf
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:col-span-5">
              <img
                src={GALLERY_ITEMS[0].image}
                alt={GALLERY_ITEMS[0].title}
                loading="lazy"
                className="aspect-square w-full rounded-xl border border-border object-cover"
              />
              <img
                src={GALLERY_ITEMS[12].image}
                alt={GALLERY_ITEMS[12].title}
                loading="lazy"
                className="aspect-square w-full rounded-xl border border-border object-cover"
              />
            </div>
          </div>
        </Card>
      </section>

      {/* Photo Gallery Preview */}
      <section className="mx-auto max-w-6xl space-y-5 px-4 sm:px-6">
        <div className="flex items-end justify-between gap-3">
          <SectionHeader eyebrow="Portfolio" title="Recent Projects" />
          <Link to="/gallery" className="shrink-0">
            <Button variant="outline" size="sm">
              Gallery
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {featuredGallery.map((item) => (
            <Link
              key={item.id}
              to="/gallery"
              className="group relative overflow-hidden rounded-xl border border-border bg-card"
            >
              <div className="aspect-[4/3] overflow-hidden bg-muted">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-2.5">
                <p className="text-[11px] font-medium text-accent">{item.categoryLabel}</p>
                <p className="truncate text-xs font-semibold text-foreground sm:text-sm">
                  {item.title}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="mx-auto max-w-4xl space-y-4 px-4 sm:px-6">
        <SectionHeader eyebrow="FAQ" title="Quick Answers" align="center" />
        <Accordion>
          {FAQS.map((faq, idx) => (
            <AccordionItem key={faq.id} title={faq.question} defaultOpen={idx === 0}>
              {faq.answer}
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* Final CTA Banner */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <Card className="bg-primary text-primary-foreground">
          <CardContent className="flex flex-col items-start justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-7">
            <div className="space-y-1">
              <h2 className="text-lg font-bold sm:text-2xl">Ready for a Yard Upgrade?</h2>
              <p className="text-xs text-primary-foreground/85 sm:text-sm">
                Share measurements & photos for an accurate quote.
              </p>
            </div>
            <div className="flex w-full gap-2.5 sm:w-auto">
              <Link to="/quote" className="flex-1 sm:flex-initial">
                <Button variant="accent" className="w-full">
                  Get Quote
                </Button>
              </Link>
              <Link to="/contact" className="flex-1 sm:flex-initial">
                <Button
                  variant="outline"
                  className="w-full border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
                >
                  Contact
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
