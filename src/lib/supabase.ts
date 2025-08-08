
import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = "https://adxiphgmmyhktrwrjdxh.supabase.co"
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFkeGlwaGdtbXloa3Ryd3JqZHhoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDc5MzkzMzYsImV4cCI6MjA2MzUxNTMzNn0.ydS_8shZPF_-uXb2zWKYpmjl9S_ukaEai7ciUOFmH3Q"

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

export type Dress = {
  id: string
  dress_number: string
  color: string | null
  color_2_optional: string | null
  length: string | null
  type: string | null
  dress_brand: string | null
  dress_notes: string | null
  size: string | null
  dress_size: string | null
  second_size_optional: string | null
  second_size_owner: string | null
  dress_owner: string | null
  dress_owner_phone: string | null
  rent_price: number | null
  sale_price: number | null
  rent_or_sale: string | null
  try_on_availability: boolean
  rental_availability: boolean
  profit_percentage_owner: number
  profit_percentage_company: number
  dress_image_url: string | null
  dress_number_numeric: number | null
  created_at: string
  updated_at: string
}
