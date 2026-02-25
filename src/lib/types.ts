export interface Category {
  id: string
  name: string
  slug: string
  description: string | null
  created_at: string
}

export interface Product {
  id: string
  product_id: string // e.g. ACE-001
  name: string
  slug: string
  category_id: string
  category?: Category
  description: string
  short_description: string
  purity: string // e.g. "99.1%"
  molecular_weight: string | null
  molecular_formula: string | null
  cas_number: string | null
  sequence: string | null
  batch_number: string
  coa_url: string | null
  image_url: string | null
  featured: boolean
  active: boolean
  created_at: string
  variants?: Variant[]
}

export interface Variant {
  id: string
  product_id: string
  name: string // e.g. "5mg", "10mg"
  sku: string
  price: number // in pence (GBP)
  stock_quantity: number
  low_stock_threshold: number
  active: boolean
}

export interface CartItem {
  variantId: string
  productId: string
  productName: string
  variantName: string
  price: number
  quantity: number
  imageUrl: string | null
  sku: string
}

export interface Order {
  id: string
  user_id: string | null
  guest_email: string | null
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'refunded'
  stripe_payment_intent_id: string | null
  stripe_session_id: string | null
  subtotal: number
  shipping: number
  discount: number
  total: number
  currency: string
  shipping_name: string
  shipping_address_line1: string
  shipping_address_line2: string | null
  shipping_city: string
  shipping_county: string | null
  shipping_postcode: string
  shipping_country: string
  coupon_code: string | null
  notes: string | null
  created_at: string
  order_items?: OrderItem[]
}

export interface OrderItem {
  id: string
  order_id: string
  variant_id: string
  product_name: string
  variant_name: string
  sku: string
  quantity: number
  unit_price: number
  total_price: number
}

export interface Coupon {
  id: string
  code: string
  discount_type: 'percentage' | 'fixed'
  discount_value: number
  min_order_amount: number | null
  max_uses: number | null
  used_count: number
  expires_at: string | null
  active: boolean
}

export interface ShippingOption {
  id: string
  name: string
  description: string
  price: number // in pence
  estimated_days: string
}

export const SHIPPING_OPTIONS: ShippingOption[] = [
  {
    id: 'standard',
    name: 'Standard Tracked',
    description: 'Royal Mail Tracked 48',
    price: 499,
    estimated_days: '2-3 business days',
  },
  {
    id: 'express',
    name: 'Express Tracked',
    description: 'Royal Mail Tracked 24',
    price: 799,
    estimated_days: '1-2 business days',
  },
  {
    id: 'next_day',
    name: 'Next Day Delivery',
    description: 'DPD Next Day (order before 2pm)',
    price: 1299,
    estimated_days: 'Next business day',
  },
]
