'use server';

import { redirect } from 'next/navigation';
import type { OrderDetails } from '@/lib/schema/order';

export async function submitOrder(data: OrderDetails) {
  // In a real application, you would process the payment and save the order to a database.
  // For this MVP, we'll just log the data to the console.
  console.log('New Order Submitted:', data);

  // Redirect to a confirmation page
  redirect('/order-confirmation');
}
