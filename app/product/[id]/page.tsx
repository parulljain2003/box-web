import { products } from '@/lib/products';
import ProductDetailClient from '@/components/ProductDetailClient';

export async function generateStaticParams() {
  return products.map((p) => ({ id: String(p.id) }));
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ProductDetailClient id={Number(id)} />;
}
