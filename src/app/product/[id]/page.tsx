import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getProduct, getProducts } from '@/lib/products';
import AddToCartWrapper from '@/components/add-to-cart-wrapper';
import ProductRecommendations from '@/components/product-recommendations';

type ProductPageProps = {
  params: {
    id: string;
  };
};

export default function ProductPage({ params }: ProductPageProps) {
  const product = getProduct(params.id);
  const allProducts = getProducts();

  if (!product) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid md:grid-cols-2 gap-12 items-start">
        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg shadow-lg">
          <Image
            src={product.image.src}
            alt={product.image.alt}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
            data-ai-hint={product.image.hint}
          />
        </div>
        <div className="space-y-6">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight font-headline">
            {product.name}
          </h1>
          <p className="text-3xl text-primary font-semibold">
            ${product.price.toFixed(2)}
          </p>
          <p className="text-muted-foreground text-lg">
            {product.longDescription}
          </p>
          <AddToCartWrapper product={product} />
        </div>
      </div>

      <div className="mt-24">
        <ProductRecommendations
          currentProductId={product.id}
          allProducts={allProducts}
        />
      </div>
    </div>
  );
}
