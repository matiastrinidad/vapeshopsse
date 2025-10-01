import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Server-side client with service role key for admin operations
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY
export const supabaseAdmin = supabaseServiceRoleKey
  ? createClient(supabaseUrl, supabaseServiceRoleKey)
  : null

// Database types
export interface Order {
  id: string
  external_reference: string
  payment_id: string
  status: 'pending' | 'approved' | 'rejected' | 'cancelled'
  amount: number
  currency: string
  customer_name: string
  customer_email: string
  customer_dni: string
  customer_phone: string
  customer_message?: string
  items: OrderItem[]
  created_at: string
  updated_at: string
}

export interface OrderItem {
  id: string
  title: string
  unit_price: number
  quantity: number
  picture_url?: string
}

export interface Sale {
  id: string
  order_id: string
  payment_id: string
  amount: number
  commission: number
  net_amount: number
  payment_method: string
  payment_type: string
  processed_at: string
  created_at: string
}