import { Link } from 'react-router-dom'
import { ArrowRight, Award, Leaf, ShieldCheck, Users } from 'lucide-react'
import { CLIENT_INFO, GALLERY_ITEMS } from '@/data/fallingLeafData'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { SectionHeader } from '@/components/shared/SectionHeader'

const PILLARS = [
  {
    title: 'Horticultural Crew',
    description: 'Experienced team trained in plant health and care.',
    icon: Users,
  },
  {
    title: 'Licensed & Insured',
    description: 'Fully insured, with trusted partners for large builds.',
    icon: ShieldCheck,
  },
  {
    title: 'Native + Ornamental Mix',
    description: 'Blended plantings built for Northern Virginia ecology.',
    icon: Leaf,
  },
]

/**
 * About Us page detailing Falling Leaf's 25+ years of experience and approach.
 */
export function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-6 sm:px-6 sm:py-10">
      {/* Header & Story */}
      <div className="grid items-center gap-6 lg:grid-cols-12">
        <div className="space-y-3.5 lg:col-span-7">
          <Badge variant="accent">About Falling Leaf</Badge>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-4xl">
            Experienced & Creative Landscape
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            {CLIENT_INFO.experienceCopy}
          </p>
          <div className="flex flex-wrap gap-2.5 pt-1">
            <Link to="/quote">
              <Button>
                Book Consultation
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link to="/gallery">
              <Button variant="outline">View Gallery</Button>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
            <img
              src={CLIENT_INFO.heroImageUrl}
              alt="Falling Leaf residential landscape project"
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="flex items-center justify-between gap-2 p-3.5">
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4 text-primary" />
                <span className="text-xs font-semibold text-foreground sm:text-sm">
                  {CLIENT_INFO.experienceYears} Years • {CLIENT_INFO.region}
                </span>
              </div>
              <Badge variant="secondary">{CLIENT_INFO.subtitle}</Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Three Pillars */}
      <section className="space-y-4">
        <SectionHeader eyebrow="Why Us" title="Craftsmanship & Local Knowledge" />
        <div className="grid gap-3.5 md:grid-cols-3">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon
            return (
              <Card key={pillar.title}>
                <CardContent className="flex items-start gap-3.5 p-4 sm:flex-col sm:p-5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-sm font-semibold text-foreground sm:text-base">
                      {pillar.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      {pillar.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>

      {/* Residential & Commercial Showcase */}
      <section className="space-y-4">
        <SectionHeader eyebrow="Properties" title="Residential & Commercial" />
        <div className="grid gap-4 sm:grid-cols-2">
          <Card className="overflow-hidden">
            <img
              src={GALLERY_ITEMS[1].image}
              alt="Residential lawn maintenance"
              loading="lazy"
              className="aspect-[16/9] w-full object-cover"
            />
            <CardContent className="space-y-1.5 p-4">
              <h3 className="text-base font-semibold text-foreground">Residential</h3>
              <p className="text-xs text-muted-foreground">
                Lawn care, cleanups, walkways, retaining walls & uplighting.
              </p>
              <Link
                to="/services/residential-maintenance"
                className="inline-flex items-center gap-1 pt-1 text-xs font-semibold text-primary hover:underline"
              >
                Residential Care <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </CardContent>
          </Card>

          <Card className="overflow-hidden">
            <img
              src={GALLERY_ITEMS[8].image}
              alt="Commercial property maintenance"
              loading="lazy"
              className="aspect-[16/9] w-full object-cover"
            />
            <CardContent className="space-y-1.5 p-4">
              <h3 className="text-base font-semibold text-foreground">Commercial</h3>
              <p className="text-xs text-muted-foreground">
                Grounds care for campuses, playgrounds & community entries.
              </p>
              <Link
                to="/services/commercial-maintenance"
                className="inline-flex items-center gap-1 pt-1 text-xs font-semibold text-primary hover:underline"
              >
                Commercial Care <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
