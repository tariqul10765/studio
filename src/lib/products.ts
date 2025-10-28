import { PlaceHolderImages } from './placeholder-images';

export type Product = {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  price: number;
  image: {
    src: string;
    alt: string;
    hint: string;
  };
};

const products: Product[] = [
  {
    id: 'prod_001',
    name: 'The Essential Trench',
    description: 'Timeless style meets modern craftsmanship.',
    longDescription: 'Our Essential Trench Coat is crafted from water-resistant cotton gabardine. Featuring a classic double-breasted silhouette, storm flap, and a belted waist, it\'s the perfect outerwear for any season. Its neutral beige tone makes it a versatile piece for any wardrobe.',
    price: 320.0,
    image: {
      src: PlaceHolderImages.find(p => p.id === 'product-1')?.imageUrl || '',
      alt: 'A stylish trench coat in beige.',
      hint: PlaceHolderImages.find(p => p.id === 'product-1')?.imageHint || '',
    },
  },
  {
    id: 'prod_002',
    name: 'Linen Classic Shirt',
    description: 'Breathable, comfortable, and effortlessly chic.',
    longDescription: 'Experience the ultimate in comfort and style with our Linen Classic Shirt. Made from 100% pure linen, this shirt is lightweight, breathable, and perfect for warm weather. It features a relaxed fit, mother-of-pearl buttons, and a crisp collar.',
    price: 95.0,
    image: {
      src: PlaceHolderImages.find(p => p.id === 'product-2')?.imageUrl || '',
      alt: 'A classic white linen shirt.',
      hint: PlaceHolderImages.find(p => p.id === 'product-2')?.imageHint || '',
    },
  },
  {
    id: 'prod_003',
    name: 'Modern Straight Jean',
    description: 'The perfect foundation for any outfit.',
    longDescription: 'Our Modern Straight Jean is designed for a flattering fit that\'s both comfortable and stylish. Made from premium denim with a hint of stretch, these high-waisted jeans feature a classic five-pocket design and a dark wash that pairs with everything.',
    price: 150.0,
    image: {
      src: PlaceHolderImages.find(p => p.id === 'product-3')?.imageUrl || '',
      alt: 'High-waisted dark wash denim jeans.',
      hint: PlaceHolderImages.find(p => p.id === 'product-3')?.imageHint || '',
    },
  },
  {
    id: 'prod_004',
    name: 'Italian Leather Loafer',
    description: 'Sophistication and comfort in every step.',
    longDescription: 'Handcrafted in Italy from supple calf leather, our loafers are the epitome of everyday luxury. They feature a cushioned insole for all-day comfort and a timeless design that can be dressed up or down. A true wardrobe staple.',
    price: 250.0,
    image: {
      src: PlaceHolderImages.find(p => p.id === 'product-4')?.imageUrl || '',
      alt: 'A pair of elegant leather loafers.',
      hint: PlaceHolderImages.find(p => p.id === 'product-4')?.imageHint || '',
    },
  },
  {
    id: 'prod_005',
    name: 'Cashmere Crewneck',
    description: 'Unparalleled softness and warmth.',
    longDescription: 'Indulge in the luxurious feel of our 100% Mongolian Cashmere Crewneck. This sweater is incredibly soft, lightweight, and warm. It has a classic fit with ribbed cuffs and hem, making it a timeless piece for cooler weather.',
    price: 280.0,
    image: {
      src: PlaceHolderImages.find(p => p.id === 'product-5')?.imageUrl || '',
      alt: 'A soft cashmere sweater in a neutral color.',
      hint: PlaceHolderImages.find(p => p.id === 'product-5')?.imageHint || '',
    },
  },
  {
    id: 'prod_006',
    name: 'Floral Silk Skirt',
    description: 'Fluid, feminine, and elegant.',
    longDescription: 'Cut from lustrous silk, our midi skirt flows beautifully with every movement. It features a delicate floral pattern and a comfortable elastic waistband. Pair it with a simple top for an effortlessly elegant look.',
    price: 180.0,
    image: {
      src: PlaceHolderImages.find(p => p.id === 'product-6')?.imageUrl || '',
      alt: 'A silk midi skirt with a subtle floral pattern.',
      hint: PlaceHolderImages.find(p => p.id === 'product-6')?.imageHint || '',
    },
  },
  {
    id: 'prod_007',
    name: 'The City Tote',
    description: 'Carry your world in style.',
    longDescription: 'The City Tote is the perfect blend of form and function. Made from durable, structured leather, it\'s spacious enough to hold all your essentials, including a laptop. It has a secure zip closure and multiple interior pockets to keep you organized.',
    price: 350.0,
    image: {
      src: PlaceHolderImages.find(p => p.id === 'product-7')?.imageUrl || '',
      alt: 'A structured leather tote bag.',
      hint: PlaceHolderImages.find(p => p.id === 'product-7')?.imageHint || '',
    },
  },
  {
    id: 'prod_008',
    name: 'Classic Tailored Blazer',
    description: 'Sharp, polished, and powerful.',
    longDescription: 'Elevate any look with our Classic Tailored Blazer. Meticulously crafted with a single-breasted design, notched lapels, and a slightly nipped-in waist for a flattering silhouette. It\'s fully lined and made from a high-quality wool blend.',
    price: 290.0,
    image: {
      src: PlaceHolderImages.find(p => p.id === 'product-8')?.imageUrl || '',
      alt: 'A tailored single-breasted blazer in black.',
      hint: PlaceHolderImages.find(p => p.id === 'product-8')?.imageHint || '',
    },
  },
   {
    id: 'prod_009',
    name: 'Gold Pendant Necklace',
    description: 'A touch of delicate sparkle.',
    longDescription: 'This simple yet elegant necklace features a small, polished gold pendant on a fine 18k gold-plated chain. It\'s perfect for layering or wearing on its own for a minimalist statement. Hypoallergenic and tarnish-resistant.',
    price: 75.0,
    image: {
      src: PlaceHolderImages.find(p => p.id === 'product-9')?.imageUrl || '',
      alt: 'A simple gold pendant necklace.',
      hint: PlaceHolderImages.find(p => p.id === 'product-9')?.imageHint || '',
    },
  },
  {
    id: 'prod_010',
    name: 'Tortoise Shell Sunglasses',
    description: 'Timeless shades for sunny days.',
    longDescription: 'Protect your eyes in style with these classic sunglasses. They feature a timeless tortoise shell frame made from high-quality acetate and offer 100% UV protection. The lenses are polarized to reduce glare.',
    price: 120.0,
    image: {
      src: PlaceHolderImages.find(p => p.id === 'product-10')?.imageUrl || '',
      alt: 'Stylish sunglasses with a tortoise shell frame.',
      hint: PlaceHolderImages.find(p => p.id === 'product-10')?.imageHint || '',
    },
  },
  {
    id: 'prod_011',
    name: 'Everyday Cotton Tee',
    description: 'The perfect, soft basic.',
    longDescription: 'Our Everyday Cotton Tee is made from premium Pima cotton for a super-soft feel and durability. It has a classic crew neck and a relaxed but not-too-loose fit, making it the ideal base layer for any outfit.',
    price: 45.0,
    image: {
      src: PlaceHolderImages.find(p => p.id === 'product-11')?.imageUrl || '',
      alt: 'A versatile cotton t-shirt in grey.',
      hint: PlaceHolderImages.find(p => p.id === 'product-11')?.imageHint || '',
    },
  },
  {
    id: 'prod_012',
    name: 'Wide-Leg Trousers',
    description: 'Comfortable elegance for any occasion.',
    longDescription: 'These wide-leg trousers offer a beautiful, flowing silhouette and exceptional comfort. Made from a soft, drapey fabric, they feature a high waist and a clean, flat-front design. Perfect for the office or a chic evening out.',
    price: 160.0,
    image: {
      src: PlaceHolderImages.find(p => p.id === 'product-12')?.imageUrl || '',
      alt: 'Comfortable and chic wide-leg trousers.',
      hint: PlaceHolderImages.find(p => p.id === 'product-12')?.imageHint || '',
    },
  }
];

export function getProducts(): Product[] {
  return products;
}

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
