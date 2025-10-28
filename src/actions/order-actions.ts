'use server';

import { z } from 'zod';
import { redirect } from 'next/navigation';

export const orderSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  address: z.string().min(5, { message: 'Address must be at least 5 characters.' }),
  city: z.string().min(2, { message: 'City must be at least 2 characters.' }),
  state: z.string().min(2, { message: 'State must be at least 2 characters.' }),
  zip: z.string().min(5, { message: 'ZIP code must be at least 5 characters.' }),
});

export type OrderDetails = z.infer<typeof orderSchema>;

export async function submitOrder(data: OrderDetails) {
  // In a real application, you would process the payment and save the order to a database.
  // For this MVP, we'll just log the data to the console.
  console.log('New Order Submitted:', data);

  // Redirect to a confirmation page
  redirect('/order-confirmation');
}
