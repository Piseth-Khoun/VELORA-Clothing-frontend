export function formatUsd(amount: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount)
}

export function formatKhr(amountUsd: number) {
  const rate = Number(process.env.NEXT_PUBLIC_CURRENCY_RATE ?? 4100)
  return `${Math.round(amountUsd * rate).toLocaleString('en-US')} ៛`
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat('en', { dateStyle: 'medium' }).format(new Date(date))
}

export function productImage(product?: { images?: Array<{ url: string }> }) {
  return product?.images?.[0]?.url ?? 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1000&q=85'
}
