import * as React from 'react'
import { Link } from 'react-router-dom'
import {
  CalendarCheck,
  ChevronRight,
  Info,
  LogOut,
  Mail,
  MapPin,
  Pencil,
  Trees,
  User,
} from 'lucide-react'
import { CLIENT_INFO } from '@/data/fallingLeafData'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'

interface UserProfileState {
  name: string
  email: string
  propertyFocus: string
  location: string
}

const MENU_ITEMS = [
  {
    title: 'My Quote Requests',
    subtitle: 'Request yard estimates & consultations',
    to: '/quote',
    icon: CalendarCheck,
  },
  {
    title: 'About Falling Leaf',
    subtitle: `${CLIENT_INFO.experienceYears} Years • Landscape, Hardscape & Uplighting`,
    to: '/about',
    icon: Info,
  },
  {
    title: 'Services & Enhancements',
    subtitle: 'Residential, Commercial & Design',
    to: '/services',
    icon: Trees,
  },
  {
    title: 'Contact Us',
    subtitle: `${CLIENT_INFO.phone} • ${CLIENT_INFO.email}`,
    to: '/contact',
    icon: Mail,
  },
] as const

/**
 * Mobile-first User Profile page matching the grouped card layout.
 */
export function ProfilePage() {
  const [profile, setProfile] = React.useState<UserProfileState>({
    name: 'Alex Mercer',
    email: 'alex.mercer@example.com',
    propertyFocus: 'Residential • Maintenance & Design',
    location: CLIENT_INFO.region,
  })
  const [isEditing, setIsEditing] = React.useState(false)
  const [draft, setDraft] = React.useState<UserProfileState>(profile)
  const [signedOut, setSignedOut] = React.useState(false)

  const openEdit = () => {
    setDraft(profile)
    setIsEditing(true)
  }

  const saveEdit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!draft.name.trim() || !draft.email.trim()) return
    setProfile(draft)
    setIsEditing(false)
  }

  return (
    <div className="mx-auto max-w-md space-y-5 px-4 py-5 pb-10">
      {/* Top Profile Summary Card */}
      <Card>
        <CardContent className="p-0">
          <div className="flex items-center justify-between gap-3 p-4">
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-primary/30 bg-secondary text-primary">
                <User className="h-6 w-6" />
              </div>
              <div className="min-w-0">
                <h1 className="truncate text-lg font-bold text-foreground">{profile.name}</h1>
                <p className="truncate text-xs text-muted-foreground">{profile.email}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={openEdit}
              aria-label="Edit profile"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-secondary/60 text-foreground transition-colors hover:bg-secondary cursor-pointer"
            >
              <Pencil className="h-4 w-4" />
            </button>
          </div>

          <Separator />

          <div className="flex items-center justify-between gap-2 px-4 py-3 text-xs text-muted-foreground">
            <span className="truncate font-medium">{profile.propertyFocus}</span>
            <span className="inline-flex shrink-0 items-center gap-1 font-medium text-foreground">
              <MapPin className="h-3.5 w-3.5 text-primary" />
              {profile.location}
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Grouped Navigation Card */}
      <Card>
        <CardContent className="divide-y divide-border p-0">
          {MENU_ITEMS.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.to}
                to={item.to}
                className="flex items-center justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-secondary/40 first:rounded-t-xl last:rounded-b-xl"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-foreground">{item.title}</p>
                    <p className="truncate text-xs text-muted-foreground">{item.subtitle}</p>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
              </Link>
            )
          })}
        </CardContent>
      </Card>

      {/* Log Out Action */}
      {signedOut ? (
        <div className="rounded-xl border border-border bg-secondary/50 p-4 text-center space-y-2.5">
          <p className="text-xs font-medium text-muted-foreground">
            Signed out of preview profile.
          </p>
          <Button size="sm" variant="outline" onClick={() => setSignedOut(false)}>
            Sign Back In
          </Button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setSignedOut(true)}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-destructive/30 bg-destructive/10 py-3 text-sm font-semibold text-destructive transition-colors hover:bg-destructive/15 cursor-pointer"
        >
          <LogOut className="h-4 w-4" />
          Log Out
        </button>
      )}

      {/* Edit Profile Modal */}
      <Dialog open={isEditing} onOpenChange={setIsEditing}>
        <DialogContent className="space-y-4">
          <h2 className="text-lg font-bold text-foreground">Edit Profile</h2>
          <form onSubmit={saveEdit} className="space-y-3.5">
            <div className="space-y-1.5">
              <Label htmlFor="profile-name">Name</Label>
              <Input
                id="profile-name"
                value={draft.name}
                onChange={(e) => setDraft((prev) => ({ ...prev, name: e.target.value }))}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="profile-email">Email</Label>
              <Input
                id="profile-email"
                type="email"
                value={draft.email}
                onChange={(e) => setDraft((prev) => ({ ...prev, email: e.target.value }))}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="profile-focus">Property Focus</Label>
              <Input
                id="profile-focus"
                value={draft.propertyFocus}
                onChange={(e) => setDraft((prev) => ({ ...prev, propertyFocus: e.target.value }))}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="profile-location">Location</Label>
              <Input
                id="profile-location"
                value={draft.location}
                onChange={(e) => setDraft((prev) => ({ ...prev, location: e.target.value }))}
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="outline" onClick={() => setIsEditing(false)}>
                Cancel
              </Button>
              <Button type="submit">Save</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
