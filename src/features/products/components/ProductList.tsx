import type { Product } from '../types';

interface ProductListProps {
  products: Product[];
}

export function ProductList({ products }: ProductListProps) {
  if (products.length === 0) {
    return <p>Nenhum produto disponivel.</p>;
  }

  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {products.map((product) => (
        <li
          key={product.id}
          style={{ border: '1px solid #ddd', padding: 12, marginBottom: 8 }}
        >
          <h2 style={{ margin: 0 }}>{product.name}</h2>
          <p style={{ margin: '4px 0 0' }}>R$ {product.price.toFixed(2)}</p>
        </li>
      ))}
    </ul>
  );
}
