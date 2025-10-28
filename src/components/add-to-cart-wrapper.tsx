'use client';

import { useEffect } from 'react';
import type { Product } from '@/lib/products';
import { useCartStore } from '@/store/cart-store';
import { useHistoryStore } from '@/store/history-store';
import { Button } from './ui/button';
import { toast } from '@/hooks/use-toast';

type AddToCartWrapperProps = {
  product: Product;
};

export default function AddToCartWrapper({ product }: AddToCartWrapperProps) {
  const { addToCart } = useCartStore();
  const { addProductToHistory } = useHistoryStore();

  useEffect(() => {
    addProductToHistory(product.id);
  }, [product.id, addProductToHistory]);

  const handleAddToCart = () => {
    addToCart(product);
    toast({
      title: 'Added to cart',
      description: `${product.name} has been added to your cart.`,
    });
  };

  return (
    <Button onClick={handleAddToCart} size="lg" className="w-full sm:w-auto">
      Add to Cart
    </Button>
  );
}
