import type { FC } from 'react';

export const Header: FC = () => {
  return (
    <header className="py-6 bg-background shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-headline font-bold text-center text-foreground tracking-wider">
          SHUB45KART
        </h1>
      </div>
    </header>
  );
};
