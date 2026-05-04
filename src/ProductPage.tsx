// ProductPage.tsx - componente monolitico original (antes da refatoracao)
import { useState, useEffect } from 'react';

export default function ProductPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/products')
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.filter((p: any) => p.active));
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Carregando...</p>;

  return (
    <div>
      <h1>Produtos</h1>
      {products.map((p: any) => (
        <div key={p.id}>
          <h2>{p.name}</h2>
          <p>R$ {p.price.toFixed(2)}</p>
        </div>
      ))}
    </div>
  );
}
