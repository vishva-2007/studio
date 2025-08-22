"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter, useParams } from "next/navigation";
import { movies } from "@/lib/data";
import type { Movie, Showtime } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import SeatSelector from "@/components/SeatSelector";
import { Clock, Calendar, Ticket, Armchair } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";

const TICKET_PRICE = 12;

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

export default function MovieBookingPage() {
  const router = useRouter();
  const params = useParams();
  const { toast } = useToast();
  
  const [movie, setMovie] = useState<Movie | null>(null);
  const [selectedShowtime, setSelectedShowtime] = useState<Showtime | null>(null);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);

  useEffect(() => {
    const movieId = params.id as string;
    const foundMovie = movies.find((m) => m.id === movieId);
    if (foundMovie) {
      setMovie(foundMovie);
      if (foundMovie.showtimes.length > 0) {
        setSelectedShowtime(foundMovie.showtimes[0]);
      }
    } else {
      router.push('/'); // Redirect if movie not found
    }
  }, [params.id, router]);

  const handleBooking = () => {
    if (!movie || !selectedShowtime || selectedSeats.length === 0) {
      toast({
        title: "Incomplete Selection",
        description: "Please select a showtime and at least one seat.",
        variant: "destructive",
      });
      return;
    }

    const newBooking = {
      id: `booking-${Date.now()}`,
      movieId: movie.id,
      movieTitle: movie.title,
      showtime: selectedShowtime.time,
      seats: selectedSeats,
      totalPrice: selectedSeats.length * TICKET_PRICE,
      bookingTime: new Date().toISOString(),
    };

    try {
      const existingBookings = JSON.parse(localStorage.getItem('userBookings') || '[]');
      localStorage.setItem('userBookings', JSON.stringify([...existingBookings, newBooking]));
      router.push(`/confirmation?bookingId=${newBooking.id}`);
    } catch (error) {
       toast({
        title: "Booking Failed",
        description: "Could not save your booking. Please try again.",
        variant: "destructive",
      });
    }
  };

  if (!movie) {
    return (
        <div className="container mx-auto px-4 py-8">
            <Skeleton className="h-12 w-1/2 mb-4" />
            <div className="grid md:grid-cols-3 gap-8">
                <Skeleton className="md:col-span-1 w-full h-[500px]" />
                <div className="md:col-span-2 space-y-4">
                    <Skeleton className="h-8 w-3/4" />
                    <Skeleton className="h-6 w-1/2" />
                    <Skeleton className="h-20 w-full" />
                    <Skeleton className="h-48 w-full" />
                </div>
            </div>
        </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
        <div className="md:col-span-1">
          <Card className="overflow-hidden">
            <Image
              src={movie.posterUrl}
              alt={`Poster for ${movie.title}`}
              width={500}
              height={750}
              className="w-full h-auto object-cover"
              data-ai-hint={movieHints[movie.id] || "movie poster"}
            />
          </Card>
        </div>
        <div className="md:col-span-2">
          <h1 className="text-4xl font-headline font-bold mb-2">{movie.title}</h1>
          <div className="flex items-center gap-4 mb-4 text-muted-foreground">
              <span>{movie.duration} mins</span>
              <Separator orientation="vertical" className="h-4" />
              <span>⭐ {movie.rating}/10</span>
          </div>
          <div className="flex flex-wrap gap-2 mb-4">
            {movie.genres.map((genre) => (
              <Badge key={genre} variant="outline">{genre}</Badge>
            ))}
          </div>
          <p className="mb-8">{movie.description}</p>

          <Card className="bg-card/50">
            <CardContent className="p-6">
              <h2 className="text-2xl font-headline mb-4">Book Your Tickets</h2>
              
              <div className="mb-6">
                <h3 className="font-semibold mb-3 flex items-center"><Calendar className="mr-2 h-5 w-5 text-primary" /> Select Date & Time</h3>
                <div className="flex flex-wrap gap-2">
                  {movie.showtimes.map((st) => (
                    <Button
                      key={st.time}
                      variant={selectedShowtime?.time === st.time ? 'default' : 'outline'}
                      onClick={() => setSelectedShowtime(st)}
                    >
                      <Clock className="mr-2 h-4 w-4" /> {st.time}
                    </Button>
                  ))}
                </div>
              </div>

              {selectedShowtime && (
                <div>
                  <h3 className="font-semibold mb-3 flex items-center"><Armchair className="mr-2 h-5 w-5 text-primary" /> Select Seats</h3>
                  <SeatSelector
                    selectedSeats={selectedSeats}
                    onSeatSelected={(seatId) =>
                      setSelectedSeats((prev) =>
                        prev.includes(seatId)
                          ? prev.filter((s) => s !== seatId)
                          : [...prev, seatId]
                      )
                    }
                  />
                </div>
              )}
            </CardContent>
          </Card>

          {selectedSeats.length > 0 && (
            <Card className="mt-6 bg-card/50">
              <CardContent className="p-6">
                 <h2 className="text-2xl font-headline mb-4">Booking Summary</h2>
                 <div className="space-y-2 text-sm">
                   <div className="flex justify-between"><span>Movie:</span><span className="font-semibold">{movie.title}</span></div>
                   <div className="flex justify-between"><span>Time:</span><span className="font-semibold">{selectedShowtime?.time}</span></div>
                   <div className="flex justify-between"><span>Seats:</span><span className="font-semibold">{selectedSeats.join(', ')}</span></div>
                   <Separator className="my-2" />
                   <div className="flex justify-between text-lg font-bold"><span>Total:</span><span>${(selectedSeats.length * TICKET_PRICE).toFixed(2)}</span></div>
                 </div>
                 <Button size="lg" className="w-full mt-6" onClick={handleBooking}>
                   <Ticket className="mr-2 h-5 w-5" /> Confirm Booking
                 </Button>
              </CardContent>
            </Card>
          )}

        </div>
      </div>
    </div>
  );
}
