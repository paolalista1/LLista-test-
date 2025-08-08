
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { type Dress } from './supabase'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price)
}

export function getAvailabilityTypes(dress: Dress) {
  const types = []
  if (dress.rent_or_sale === 'rent' && dress.rental_availability) types.push('Rent')
  if (dress.rent_or_sale === 'sale' || dress.rent_or_sale === 'both') types.push('Sale')
  if (dress.try_on_availability) types.push('Try-On')
  return types
}

export function getDressStatus(dress: Dress) {
  if (!dress.rental_availability) return { label: 'Currently Rented', color: 'text-orange-600' }
  return { label: 'Available', color: 'text-green-600' }
}

export type { Dress } from './supabase'
