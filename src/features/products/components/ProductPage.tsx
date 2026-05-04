import { useProducts } from '../hooks/useProducts';
import { ProductList } from './ProductList';

export default function ProductPage() {
  const { products, loading, error } = useProducts();

  if (loading) return <p>Carregando...</p>;
  if (error) return <p>Erro: {error}</p>;

  return (
    <section>
      <h1>Produtos</h1>
      <ProductList products={products} />
    </section>
  );
}
