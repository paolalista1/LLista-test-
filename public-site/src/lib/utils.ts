
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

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
  if (dress.available_for_rent) types.push('Rent')
  if (dress.available_for_sale) types.push('Sale')
  if (dress.available_for_try_on) types.push('Try-On')
  return types
}

export function getDressStatus(dress: Dress) {
  if (dress.is_sold) return { label: 'Sold', color: 'text-gray-500' }
  if (!dress.availability_status) return { label: 'Currently Rented', color: 'text-orange-600' }
  return { label: 'Available', color: 'text-green-600' }
}

export type { Dress } from './supabase'
