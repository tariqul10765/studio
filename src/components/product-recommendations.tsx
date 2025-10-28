'use client';

import { useEffect, useState, useMemo } from 'react';
import { recommendProducts } from '@/ai/flows/product-recommendations';
import { useHistoryStore } from '@/store/history-store';
import type { Product } from '@/lib/products';
import ProductCard from './product-card';
import { Skeleton } from './ui/skeleton';
import { getProducts } from '@/lib/products';

type ProductRecommendationsProps = {
  currentProductId: string;
};

export default function ProductRecommendations({
  currentProductId,
}: ProductRecommendationsProps) {
  const { viewedProductIds } = useHistoryStore();
  const [recommendedProducts, setRecommendedProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isReady, setIsReady] = useState(false);
  const allProducts = useMemo(() => getProducts(), []);

  useEffect(() => {
    // Ensure this runs only on the client where localStorage is available
    setIsReady(true);
  }, []);

  useEffect(() => {
    async function fetchRecommendations() {
      // Don't run until the component is mounted and ready
      if (!isReady || viewedProductIds.length === 0 || allProducts.length === 0) {
        setIsLoading(false);
        return;
      }
      
      setIsLoading(true);
      try {
        const result = await recommendProducts({
          viewingHistory: viewedProductIds.join(','),
          currentProductId: currentProductId,
        });

        if (result.productIds) {
          const products = result.productIds
            .map((id) => allProducts.find((p) => p.id === id))
            .filter((p): p is Product => !!p)
            .filter((p) => p.id !== currentProductId)
            .slice(0, 4);
          setRecommendedProducts(products);
        } else {
          setRecommendedProducts([]);
        }
      } catch (error) {
        console.error('Failed to fetch product recommendations:', error);
        setRecommendedProducts([]);
      } finally {
        setIsLoading(false);
      }
    }

    fetchRecommendations();
  }, [isReady, viewedProductIds, currentProductId, allProducts]);

  const hasRecommendations = useMemo(() => recommendedProducts.length > 0, [recommendedProducts]);

  if (isLoading) {
    return (
      <div>
        <h2 className="text-2xl font-bold tracking-tight font-headline mb-8">
          You Might Also Like
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="space-y-2">
                <Skeleton className="h-[400px] w-full" />
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!hasRecommendations) {
    return null;
  }

  return (
    <div>
      <h2 className="text-2xl font-bold tracking-tight font-headline mb-8">
        You Might Also Like
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {recommendedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
