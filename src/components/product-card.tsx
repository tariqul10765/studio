'use client';

import Image from 'next/image';
import Link from 'next/link';
import { toast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import type { Product } from '@/lib/products';
import { useCartStore } from '@/store/cart-store';

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCartStore();

  const handleAddToCart = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    addToCart(product);
    toast({
      title: 'Added to cart',
      description: `${product.name} has been added to your cart.`,
    });
  };

  return (
    <Link href={`/product/${product.id}`} className="group contents">
      <Card className="overflow-hidden relative h-full">
        <div className="relative aspect-[3/4] w-full">
          <Image
            src={product.image.src}
            alt={product.image.alt}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            data-ai-hint={product.image.hint}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
          <CardTitle className="text-xl font-bold font-headline leading-tight [text-shadow:_1px_1px_2px_rgb(0_0_0_/_50%)]">
            {product.name}
          </CardTitle>
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 pt-2">
            <p className="text-lg font-semibold">${product.price.toFixed(2)}</p>
            <Button
              onClick={handleAddToCart}
              className="mt-4 w-full bg-white text-black hover:bg-white/90"
            >
              Add to Cart
            </Button>
          </div>
        </div>
      </Card>
    </Link>
  );
}
