import ProductCard from '@/components/product-card';
import { getProducts } from '@/lib/products';
import type { Product } from '@/lib/products';

export default function Home() {
  const products: Product[] = getProducts();

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-center mb-12 font-headline">
        Discover Our Collection
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
