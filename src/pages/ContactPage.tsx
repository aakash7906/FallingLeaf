import * as React from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, ExternalLink, Mail, MapPin, Phone } from 'lucide-react'
import { CLIENT_INFO } from '@/data/fallingLeafData'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { SectionHeader } from '@/components/shared/SectionHeader'

/**
 * Contact Us page with direct call/email actions, social links, and quick inquiry form.
 */
export function ContactPage() {
  const [name, setName] = React.useState('')
  const [email, setEmail] = React.useState('')
  const [phone, setPhone] = React.useState('')
  const [message, setMessage] = React.useState('')
  const [error, setError] = React.useState<string | null>(null)
  const [sent, setSent] = React.useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    if (!name.trim()) {
      setError('Please enter your name.')
      return
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.')
      return
    }
    if (message.trim().length < 8) {
      setError('Please enter a short message or question.')
      return
    }
    setSent(true)
  }

  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-8 sm:px-6 sm:py-12">
      <SectionHeader
        eyebrow="Contact"
        title="Get in Touch"
        description="Call, email, or send a quick message."
      />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Direct Contact Channels */}
        <div className="space-y-4 lg:col-span-5">
          <Card>
            <CardContent className="space-y-4 p-5">
              <a
                href={CLIENT_INFO.phoneHref}
                className="flex items-center gap-3.5 rounded-xl border border-border bg-secondary/40 p-3.5 transition-colors hover:bg-secondary"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-medium text-muted-foreground">Call Us</p>
                  <p className="text-base font-semibold text-foreground">{CLIENT_INFO.phone}</p>
                </div>
              </a>

              <a
                href={CLIENT_INFO.emailHref}
                className="flex items-center gap-3.5 rounded-xl border border-border bg-secondary/40 p-3.5 transition-colors hover:bg-secondary"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Mail className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-muted-foreground">Email</p>
                  <p className="truncate text-sm font-semibold text-foreground sm:text-base">
                    {CLIENT_INFO.email}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-3.5 rounded-xl border border-border bg-secondary/40 p-3.5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-medium text-muted-foreground">Service Area</p>
                  <p className="text-sm font-semibold text-foreground">
                    {CLIENT_INFO.region} & Surrounding Areas
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Follow Falling Leaf</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2.5">
              <p className="text-xs text-muted-foreground">
                Be sure to check us out on Facebook, Instagram, and TikTok.
              </p>
              <div className="flex flex-wrap gap-2">
                <a
                  href={CLIENT_INFO.socials.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-2 text-xs font-semibold text-foreground hover:bg-secondary transition-colors"
                >
                  Facebook <ExternalLink className="h-3.5 w-3.5 text-muted-foreground" />
                </a>
                <a
                  href={CLIENT_INFO.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-2 text-xs font-semibold text-foreground hover:bg-secondary transition-colors"
                >
                  Instagram <ExternalLink className="h-3.5 w-3.5 text-muted-foreground" />
                </a>
                <a
                  href={CLIENT_INFO.socials.tiktok}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-2 text-xs font-semibold text-foreground hover:bg-secondary transition-colors"
                >
                  TikTok <ExternalLink className="h-3.5 w-3.5 text-muted-foreground" />
                </a>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Inquiry Form */}
        <Card className="lg:col-span-7">
          <CardHeader>
            <CardTitle>Send a Message</CardTitle>
          </CardHeader>
          <CardContent>
            {sent ? (
              <div className="space-y-4 py-6 text-center">
                <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-success/15 text-success">
                  <CheckCircle2 className="h-6 w-6" />
                </span>
                <div className="space-y-1.5">
                  <Badge variant="success">Message Sent (Preview)</Badge>
                  <h3 className="text-lg font-bold text-foreground">
                    Thanks for reaching out, {name}!
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    We have prepared your inquiry. Need a full yard estimate with measurements and
                    photos?
                  </p>
                </div>
                <div className="flex flex-col gap-2.5 pt-2 sm:flex-row sm:justify-center">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSent(false)
                      setName('')
                      setEmail('')
                      setPhone('')
                      setMessage('')
                    }}
                  >
                    Send Another Message
                  </Button>
                  <Link to="/quote">
                    <Button className="w-full sm:w-auto">Go to Quote Builder</Button>
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div
                    role="alert"
                    className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-2.5 text-sm font-medium text-destructive"
                  >
                    {error}
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="contact-name">Name *</Label>
                  <Input
                    id="contact-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="contact-email">Email *</Label>
                    <Input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contact-phone">Phone</Label>
                    <Input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="703-555-0199"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contact-message">How can we help? *</Label>
                  <Textarea
                    id="contact-message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ask a question or tell us about your residential or commercial property..."
                  />
                </div>

                <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-muted-foreground">
                    Have yard measurements & photos?{' '}
                    <Link to="/quote" className="font-semibold text-primary underline">
                      Use the Quote Builder
                    </Link>
                  </p>
                  <Button type="submit" className="w-full sm:w-auto">
                    Send Message
                  </Button>
                </div>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
