import type { FC } from 'react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export const Header: FC = () => {
  return (
    <header className="py-6 bg-background shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <h1 className="text-4xl font-headline font-bold text-foreground tracking-wider">
          SHUB45KART
        </h1>
        <Button asChild variant="outline">
          <Link href="/auth">Login / Sign Up</Link>
        </Button>
      </div>
    </header>
  );
};
