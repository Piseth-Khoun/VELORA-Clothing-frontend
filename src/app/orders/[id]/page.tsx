import { OrderTrackingScreen } from '../../../components/storefront'

export default async function OrderPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return <OrderTrackingScreen id={id} />
}
