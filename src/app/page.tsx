import Link from 'next/link';
import { movies } from '@/lib/data';
import type { Movie } from '@/lib/types';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-headline font-bold mb-8 text-center text-primary">Now Showing</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {movies.map((movie: Movie) => (
          <Card key={movie.id} className="flex flex-col overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-xl bg-card justify-between">
            <CardContent className="p-6 flex-grow flex items-center justify-center">
              <h2 className="font-headline text-xl text-center">{movie.title}</h2>
            </CardContent>
            <CardFooter className="p-4 pt-0">
              <Button asChild className="w-full" variant="default">
                <Link href={`/movies/${movie.id}`}>Book Tickets</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
