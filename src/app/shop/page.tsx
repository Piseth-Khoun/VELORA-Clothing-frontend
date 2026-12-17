import { ShopScreen } from '../../components/storefront'

export default async function ShopPage({ searchParams }: { searchParams: Promise<{ sort?: string }> }) {
  const { sort } = await searchParams
  const initialSort = sort === 'price_asc' || sort === 'price_desc' ? sort : 'new'
  return <ShopScreen initialSort={initialSort} />
}
