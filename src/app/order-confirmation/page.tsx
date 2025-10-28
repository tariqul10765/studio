'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { CheckCircle } from 'lucide-react';
import { useCartStore } from '@/store/cart-store';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function OrderConfirmationPage() {
  const { clearCart } = useCartStore();

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 flex items-center justify-center min-h-[calc(100svh-14rem)]">
      <Card className="w-full max-w-lg text-center shadow-lg">
        <CardHeader className="items-center">
            <CheckCircle className="h-16 w-16 text-green-500 mb-4" />
            <CardTitle className="text-3xl font-bold font-headline">Thank You for Your Order!</CardTitle>
            <CardDescription className="pt-2">Your order has been placed successfully.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            We have received your order and are preparing it for shipment. You will receive an email confirmation shortly.
          </p>
          <Button asChild className="mt-8">
            <Link href="/">Continue Shopping</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
