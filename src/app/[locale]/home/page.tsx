import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tractor, ShoppingCart } from 'lucide-react';
import Image from 'next/image';

export default function HomePage() {
  return (
    <div className="relative flex min-h-[calc(100vh-theme(spacing.14))] flex-col items-center justify-center overflow-hidden bg-background p-4 text-center">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1464977464375-1e4414ab14b1?q=80&w=2070&auto=format&fit=crop"
          alt="Lush green field"
          fill
          className="object-cover"
          data-ai-hint="farm field"
          priority
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div className="relative z-10 flex flex-col items-center">
        <Card className="max-w-xl animate-fade-in-up bg-background/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-4xl font-bold tracking-tight text-primary md:text-5xl">
              Welcome to farmerhive
            </CardTitle>
            <CardDescription className="text-lg text-foreground/80 md:text-xl">
              Your peer-to-peer marketplace for agricultural tools and supplies.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button asChild size="lg">
              <Link href="/rent">
                <Tractor className="mr-2" />
                Rent Equipment
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/buy">
                <ShoppingCart className="mr-2" />
                Buy Supplies
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
