import * as React from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  ImagePlus,
  Ruler,
  Trash2,
} from 'lucide-react'
import type { QuoteFormData } from '@/types/landscape'
import { CLIENT_INFO, SERVICES } from '@/data/fallingLeafData'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Textarea } from '@/components/ui/textarea'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { cn } from '@/lib/utils'

const TIMELINES = [
  'As soon as possible',
  'Within 2–4 weeks',
  'Next season / Flexible',
  'Ongoing maintenance inquiry',
]

const STEP_LABELS = ['Services', 'Yard Details', 'Contact Info', 'Review']

/**
 * Multi-step Quote & Consultation Request workflow (frontend-only simulation).
 */
export function QuotePage() {
  const [searchParams] = useSearchParams()
  const preselectedService = searchParams.get('service')
  const preselectedOption = searchParams.get('option')

  const [step, setStep] = React.useState(0)
  const [submittedRef, setSubmittedRef] = React.useState<string | null>(null)
  const [error, setError] = React.useState<string | null>(null)

  const [form, setForm] = React.useState<QuoteFormData>(() => ({
    propertyType:
      preselectedService === 'commercial-maintenance' ? 'Commercial' : 'Residential',
    selectedServices: preselectedService ? [preselectedService] : [],
    preferredTimeline: TIMELINES[0],
    yardMeasurements: '',
    projectDescription: preselectedOption ? `Interested in: ${preselectedOption}. ` : '',
    photoNames: [],
    name: '',
    email: '',
    phone: '',
    address: '',
  }))

  const toggleService = (slug: string) => {
    setForm((prev) => {
      const exists = prev.selectedServices.includes(slug)
      return {
        ...prev,
        selectedServices: exists
          ? prev.selectedServices.filter((s) => s !== slug)
          : [...prev.selectedServices, slug],
      }
    })
  }

  const handlePhotoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files || files.length === 0) return
    const names = Array.from(files).map((f) => f.name)
    setForm((prev) => ({
      ...prev,
      photoNames: Array.from(new Set([...prev.photoNames, ...names])),
    }))
    e.target.value = ''
  }

  const removePhoto = (name: string) => {
    setForm((prev) => ({
      ...prev,
      photoNames: prev.photoNames.filter((n) => n !== name),
    }))
  }

  const validateAndNext = () => {
    setError(null)
    if (step === 0 && form.selectedServices.length === 0) {
      setError('Please select at least one service to continue.')
      return
    }
    if (step === 1 && form.projectDescription.trim().length < 10) {
      setError('Please provide a brief description of your project (at least 10 characters).')
      return
    }
    if (step === 2) {
      if (!form.name.trim()) {
        setError('Please enter your full name.')
        return
      }
      if (!form.email.trim() || !form.email.includes('@')) {
        setError('Please enter a valid email address.')
        return
      }
      if (!form.address.trim()) {
        setError('Please enter your property street, city, and zip code.')
        return
      }
    }
    setStep((prev) => Math.min(prev + 1, 3))
  }

  const handleSubmit = () => {
    const refNumber = `FL-${Math.floor(100000 + Math.random() * 900000)}`
    setSubmittedRef(refNumber)
  }

  const resetWorkflow = () => {
    setSubmittedRef(null)
    setStep(0)
    setError(null)
    setForm({
      propertyType: 'Residential',
      selectedServices: [],
      preferredTimeline: TIMELINES[0],
      yardMeasurements: '',
      projectDescription: '',
      photoNames: [],
      name: '',
      email: '',
      phone: '',
      address: '',
    })
  }

  if (submittedRef) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6 sm:py-14">
        <Card className="border-success/40">
          <CardContent className="space-y-6 p-6 text-center sm:p-8">
            <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-success/15 text-success">
              <CheckCircle2 className="h-8 w-8" />
            </span>

            <div className="space-y-2">
              <Badge variant="success">Simulated Request Received</Badge>
              <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
                Thank You, {form.name}!
              </h1>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Your quote request has been prepared for review. Reference ID:{' '}
                <span className="font-semibold text-foreground">{submittedRef}</span>
              </p>
            </div>

            <div className="rounded-xl border border-border bg-secondary/40 p-4 text-left text-sm space-y-2">
              <div className="flex justify-between gap-2">
                <span className="text-muted-foreground">Property Type</span>
                <span className="font-medium text-foreground">{form.propertyType}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-muted-foreground">Services</span>
                <span className="font-medium text-foreground text-right">
                  {form.selectedServices
                    .map((slug) => SERVICES.find((s) => s.slug === slug)?.shortTitle ?? slug)
                    .join(', ')}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-muted-foreground">Timeline</span>
                <span className="font-medium text-foreground">{form.preferredTimeline}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-muted-foreground">Photos Attached</span>
                <span className="font-medium text-foreground">{form.photoNames.length}</span>
              </div>
            </div>

            <p className="text-xs text-muted-foreground">
              Need immediate assistance? Call us directly at{' '}
              <a href={CLIENT_INFO.phoneHref} className="font-semibold text-primary underline">
                {CLIENT_INFO.phone}
              </a>{' '}
              or email{' '}
              <a href={CLIENT_INFO.emailHref} className="font-semibold text-primary underline">
                {CLIENT_INFO.email}
              </a>
              .
            </p>

            <div className="flex flex-col gap-2.5 sm:flex-row sm:justify-center">
              <Button onClick={resetWorkflow} variant="outline">
                Submit Another Request
              </Button>
              <Link to="/">
                <Button className="w-full sm:w-auto">Return to Home</Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <SectionHeader
        eyebrow="Get A Quote"
        title="Request an Estimate"
        description="Share yard measurements, project notes & photos."
      />

      {/* Stepper */}
      <div className="grid grid-cols-4 gap-2">
        {STEP_LABELS.map((label, idx) => {
          const isCompleted = idx < step
          const isCurrent = idx === step
          return (
            <div key={label} className="space-y-1.5">
              <div
                className={cn(
                  'h-1.5 w-full rounded-full transition-colors',
                  isCompleted || isCurrent ? 'bg-primary' : 'bg-muted',
                )}
              />
              <p
                className={cn(
                  'text-[11px] font-medium sm:text-xs',
                  isCurrent ? 'text-primary font-semibold' : 'text-muted-foreground',
                )}
              >
                {idx + 1}. {label}
              </p>
            </div>
          )
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{STEP_LABELS[step]}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {error && (
            <div
              role="alert"
              className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive"
            >
              {error}
            </div>
          )}

          {/* Step 1: Property & Services */}
          {step === 0 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <Label>Property Type</Label>
                <div className="grid grid-cols-2 gap-3">
                  {(['Residential', 'Commercial'] as const).map((type) => {
                    const active = form.propertyType === type
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setForm((prev) => ({ ...prev, propertyType: type }))}
                        className={cn(
                          'rounded-xl border px-4 py-3 text-sm font-semibold transition-all cursor-pointer',
                          active
                            ? 'border-primary bg-primary text-primary-foreground'
                            : 'border-border bg-card text-foreground hover:bg-secondary',
                        )}
                      >
                        {type}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="space-y-2.5">
                <Label>Select One or More Services</Label>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {SERVICES.map((service) => {
                    const selected = form.selectedServices.includes(service.slug)
                    return (
                      <button
                        key={service.slug}
                        type="button"
                        onClick={() => toggleService(service.slug)}
                        className={cn(
                          'flex items-start justify-between gap-3 rounded-xl border p-3.5 text-left transition-all cursor-pointer',
                          selected
                            ? 'border-primary bg-secondary/70 ring-1 ring-primary'
                            : 'border-border bg-card hover:bg-secondary/40',
                        )}
                      >
                        <div className="space-y-0.5">
                          <p className="text-sm font-semibold text-foreground">{service.title}</p>
                          <p className="text-xs text-muted-foreground">{service.audience}</p>
                        </div>
                        <span
                          className={cn(
                            'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border',
                            selected
                              ? 'border-primary bg-primary text-primary-foreground'
                              : 'border-input bg-background',
                          )}
                        >
                          {selected && <Check className="h-3.5 w-3.5" />}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Yard Measurements, Description & Photos */}
          {step === 1 && (
            <div className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="yard-measurements" className="inline-flex items-center gap-1.5">
                  <Ruler className="h-4 w-4 text-primary" />
                  Yard Measurements (Optional)
                </Label>
                <Input
                  id="yard-measurements"
                  value={form.yardMeasurements}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, yardMeasurements: e.target.value }))
                  }
                  placeholder="e.g., Front bed ~25ft x 6ft, or 0.4 acre lot"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="project-desc">Project Description *</Label>
                <Textarea
                  id="project-desc"
                  value={form.projectDescription}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, projectDescription: e.target.value }))
                  }
                  placeholder="Describe your yard goals, plant preferences (native/non-native), hardscape ideas, or maintenance needs..."
                />
              </div>

              <div className="space-y-2">
                <Label className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-primary" />
                  Preferred Timeline
                </Label>
                <div className="grid gap-2 sm:grid-cols-2">
                  {TIMELINES.map((timeline) => {
                    const active = form.preferredTimeline === timeline
                    return (
                      <button
                        key={timeline}
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({ ...prev, preferredTimeline: timeline }))
                        }
                        className={cn(
                          'rounded-lg border px-3.5 py-2.5 text-left text-xs font-medium transition-colors cursor-pointer sm:text-sm',
                          active
                            ? 'border-primary bg-secondary text-primary font-semibold'
                            : 'border-border bg-card text-foreground hover:bg-secondary/50',
                        )}
                      >
                        {timeline}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="space-y-2.5">
                <Label htmlFor="yard-photos" className="inline-flex items-center gap-1.5">
                  <ImagePlus className="h-4 w-4 text-primary" />
                  Attach Yard Pictures (Simulated)
                </Label>
                <div className="rounded-xl border border-dashed border-input bg-secondary/30 p-4 text-center space-y-2">
                  <input
                    id="yard-photos"
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handlePhotoSelect}
                    className="sr-only"
                  />
                  <label
                    htmlFor="yard-photos"
                    className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground shadow-2xs hover:bg-secondary"
                  >
                    <ImagePlus className="h-4 w-4 text-primary" />
                    Choose Yard Photos
                  </label>
                  <p className="text-xs text-muted-foreground">
                    Attachments ({form.photoNames.length}) — photos stay local in this UI preview.
                  </p>
                </div>

                {form.photoNames.length > 0 && (
                  <ul className="space-y-1.5">
                    {form.photoNames.map((fileName) => (
                      <li
                        key={fileName}
                        className="flex items-center justify-between rounded-lg border border-border bg-card px-3 py-2 text-xs"
                      >
                        <span className="truncate font-medium text-foreground">{fileName}</span>
                        <button
                          type="button"
                          onClick={() => removePhoto(fileName)}
                          aria-label={`Remove ${fileName}`}
                          className="text-muted-foreground hover:text-destructive cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )}

          {/* Step 3: Contact Info */}
          {step === 2 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="quote-name">Name *</Label>
                <Input
                  id="quote-name"
                  value={form.name}
                  onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="Your full name"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="quote-email">Email *</Label>
                  <Input
                    id="quote-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="you@example.com"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="quote-phone">Phone</Label>
                  <Input
                    id="quote-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                    placeholder="703-555-0199"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="quote-address">Address (Street, City, Zip Code) *</Label>
                <Input
                  id="quote-address"
                  value={form.address}
                  onChange={(e) => setForm((prev) => ({ ...prev, address: e.target.value }))}
                  placeholder="123 Oak Ridge Rd, Fairfax, VA 22030"
                />
              </div>
            </div>
          )}

          {/* Step 4: Review Summary */}
          {step === 3 && (
            <div className="space-y-4 text-sm">
              <p className="text-muted-foreground">
                Please review your quote details before submitting your request.
              </p>

              <div className="rounded-xl border border-border bg-secondary/40 p-4 space-y-3">
                <div className="flex justify-between gap-4">
                  <span className="text-muted-foreground">Property Type</span>
                  <span className="font-semibold text-foreground">{form.propertyType}</span>
                </div>
                <Separator />
                <div className="flex justify-between gap-4">
                  <span className="text-muted-foreground">Selected Services</span>
                  <span className="font-semibold text-foreground text-right">
                    {form.selectedServices
                      .map((slug) => SERVICES.find((s) => s.slug === slug)?.title ?? slug)
                      .join(', ')}
                  </span>
                </div>
                <Separator />
                <div className="flex justify-between gap-4">
                  <span className="text-muted-foreground">Timeline</span>
                  <span className="font-medium text-foreground">{form.preferredTimeline}</span>
                </div>
                {form.yardMeasurements && (
                  <>
                    <Separator />
                    <div className="flex justify-between gap-4">
                      <span className="text-muted-foreground">Measurements</span>
                      <span className="font-medium text-foreground text-right">
                        {form.yardMeasurements}
                      </span>
                    </div>
                  </>
                )}
                <Separator />
                <div className="space-y-1">
                  <span className="text-muted-foreground">Project Description</span>
                  <p className="font-medium text-foreground">{form.projectDescription}</p>
                </div>
                <Separator />
                <div className="flex justify-between gap-4">
                  <span className="text-muted-foreground">Contact</span>
                  <span className="font-medium text-foreground text-right">
                    {form.name} • {form.email}
                    {form.phone ? ` • ${form.phone}` : ''}
                  </span>
                </div>
                <Separator />
                <div className="flex justify-between gap-4">
                  <span className="text-muted-foreground">Property Address</span>
                  <span className="font-medium text-foreground text-right">{form.address}</span>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between gap-3 pt-2">
            {step > 0 ? (
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setError(null)
                  setStep((prev) => prev - 1)
                }}
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
            ) : (
              <div />
            )}

            {step < 3 ? (
              <Button type="button" onClick={validateAndNext}>
                Continue
                <ArrowRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button type="button" variant="accent" onClick={handleSubmit}>
                Submit Quote Request
                <CheckCircle2 className="h-4 w-4" />
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
