import Link from 'next/link';
import Image from 'next/image';
import { movies } from '@/lib/data';
import type { Movie } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const movieHints: Record<string, string> = {
  '1': 'superhero space',
  '2': 'fantasy sorceress',
  '3': 'underwater city',
  '4': 'paris romance',
  '5': 'space comedy',
  '6': 'animated forest',
  '7': 'crime mystery',
  '8': 'haunted house',
  '9': 'ancient warrior',
  '10': 'cyberpunk city',
  '11': 'family campfire',
  '12': 'nature landscape',
}

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-headline font-bold mb-8 text-center text-primary">Now Showing</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {movies.map((movie: Movie) => (
          <Card key={movie.id} className="flex flex-col overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-xl bg-card">
            <CardHeader className="p-0">
              <Image
                src={movie.posterUrl}
                alt={`Poster for ${movie.title}`}
                width={500}
                height={750}
                className="w-full h-auto object-cover aspect-[2/3]"
                data-ai-hint={movieHints[movie.id] || "movie poster"}
              />
            </CardHeader>
            <CardContent className="p-4 flex-grow">
              <CardTitle className="font-headline text-xl mb-2">{movie.title}</CardTitle>
              <div className="flex flex-wrap gap-2 mb-2">
                {movie.genres.map(genre => <Badge key={genre} variant="secondary">{genre}</Badge>)}
              </div>
              <p className="text-sm text-card-foreground/80 line-clamp-3">{movie.description}</p>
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
