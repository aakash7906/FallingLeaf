export type ServiceCategory = 'all' | 'residential' | 'commercial' | 'design'

export type GalleryCategory = 'all' | 'residential' | 'commercial' | 'design'

export interface ServiceOption {
  id: string
  label: string
  description: string
}

export interface ServiceItem {
  slug: string
  title: string
  shortTitle: string
  category: Exclude<ServiceCategory, 'all'>
  audience: 'Residential' | 'Commercial' | 'Residential & Commercial'
  tagline: string
  description: string
  image: string
  highlights: string[]
  options: ServiceOption[]
}

export interface GalleryItem {
  id: string
  title: string
  category: Exclude<GalleryCategory, 'all'>
  categoryLabel: string
  image: string
  caption: string
  relatedServiceSlug: string
}

export interface FaqItem {
  id: string
  question: string
  answer: string
}

export interface QuoteFormData {
  propertyType: 'Residential' | 'Commercial'
  selectedServices: string[]
  preferredTimeline: string
  yardMeasurements: string
  projectDescription: string
  photoNames: string[]
  name: string
  email: string
  phone: string
  address: string
}
