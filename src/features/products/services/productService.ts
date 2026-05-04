import type { Product } from '../types';

export async function fetchProducts(): Promise<Product[]> {
  const res = await fetch('/api/products');
  if (!res.ok) throw new Error('Falha ao buscar produtos');
  return res.json();
}
