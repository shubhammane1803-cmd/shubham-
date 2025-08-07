import Image from 'next/image';
import type { FC } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ExternalLink } from 'lucide-react';

export interface Product {
  id: string;
  title: string;
  description: string;
  price: string;
  imageUrl: string;
  dataAiHint: string;
  affiliateUrl: string;
  source: 'Amazon' | 'Flipkart';
}

interface ProductCardProps {
  product: Product;
}

export const ProductCard: FC<ProductCardProps> = ({ product }) => {
  return (
    <Card className="flex flex-col overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 bg-card">
      <CardHeader className="p-0">
        <div className="relative">
          <Image
            src={product.imageUrl}
            alt={product.title}
            width={600}
            height={400}
            className="w-full h-48 object-cover rounded-t-lg"
            data-ai-hint={product.dataAiHint}
          />
           <Badge
            className="absolute top-3 right-3"
            variant={product.source === 'Amazon' ? 'secondary' : 'default'}
          >
            {product.source}
          </Badge>
        </div>
         <div className="p-6">
            <CardTitle className="text-xl font-bold font-headline">{product.title}</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="flex-grow p-6 pt-0">
        <CardDescription>{product.description}</CardDescription>
        <p className="mt-4 text-2xl font-bold text-foreground">{product.price}</p>
      </CardContent>
      <CardFooter className="p-6 pt-0">
        <Button asChild className="w-full text-lg font-bold">
          <a href={product.affiliateUrl} target="_blank" rel="noopener noreferrer">
            Buy Now
            <ExternalLink className="ml-2 h-5 w-5" />
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
};
