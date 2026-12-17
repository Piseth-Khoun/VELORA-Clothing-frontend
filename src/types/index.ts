export type ProductImage = { id: string; url: string; alt_text: string | null; position: number }
export type ProductVariant = {
  id: string
  size: string
  color: string
  sku: string
  stock_quantity: number
  price_usd: number | null
}
export type Product = {
  id: string
  name: string
  slug: string
  description: string
  category_id: string | null
  price_usd: number
  compare_at_usd: number | null
  currency: 'USD'
  is_featured: boolean
  images: ProductImage[]
  variants: ProductVariant[]
  categories?: { name: string; slug: string } | null
}
export type CartItem = {
  id: string
  quantity: number
  variant_id: string
  product_variants: ProductVariant & { products: Product }
}
export type Cart = { id: string; items: CartItem[] }
export type Customer = { id: string; email: string; full_name: string; phone?: string | null; role: 'customer' | 'admin' }
export type Order = {
  id: string
  order_number: string
  status: string
  payment_method: string
  total_usd: number
  total_khr: number
  created_at: string
  shipping_address: Record<string, string>
  shipping_carrier?: string | null
  tracking_number?: string | null
  order_items: Array<{ id: string; quantity: number; unit_price_usd: number; product_name: string }>
}
export type ApiResponse<T> = { data: T; message?: string }
