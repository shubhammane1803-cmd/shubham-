import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { ProductCard, type Product } from '@/components/product-card';

const products: Product[] = [
  {
    id: '1',
    title: 'High-Performance Laptop',
    description: 'A powerful and sleek laptop for all your professional and personal needs. Features the latest processor and a stunning display.',
    price: '$1299.99',
    imageUrl: 'https://placehold.co/600x400',
    dataAiHint: 'laptop computer',
    affiliateUrl: 'https://www.amazon.com/dp/example1',
    source: 'Amazon',
  },
  {
    id: '2',
    title: 'Wireless Noise-Cancelling Headphones',
    description: 'Immerse yourself in music with these top-tier headphones. Unmatched sound quality and comfort for long listening sessions.',
    price: '$349.00',
    imageUrl: 'https://placehold.co/600x400',
    dataAiHint: 'headphones audio',
    affiliateUrl: 'https://www.flipkart.com/p/example2',
    source: 'Flipkart',
  },
  {
    id: '3',
    title: 'Smart Fitness Watch',
    description: 'Track your fitness goals, monitor your health, and stay connected on the go with this stylish and feature-packed smartwatch.',
    price: '$199.50',
    imageUrl: 'https://placehold.co/600x400',
    dataAiHint: 'smartwatch technology',
    affiliateUrl: 'https://www.amazon.com/dp/example3',
    source: 'Amazon',
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
