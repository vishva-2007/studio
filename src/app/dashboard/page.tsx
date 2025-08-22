"use client";

import { useEffect, useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Ticket, Film, Calendar, Clock, Armchair } from 'lucide-react';
import type { Booking } from '@/lib/types';

export default function DashboardPage() {
    const [upcomingBookings, setUpcomingBookings] = useState<Booking[]>([]);
    const [pastBookings, setPastBookings] = useState<Booking[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        try {
            const allBookings: Booking[] = JSON.parse(localStorage.getItem('userBookings') || '[]');
            const now = new Date();
            
            // Simple logic: assumes bookings are for today. A real app would store the full date.
            const upcoming = allBookings.filter(b => {
                const [hours, minutes] = b.showtime.split(':').map(Number);
                const showtimeDate = new Date();
                showtimeDate.setHours(hours, minutes, 0, 0);
                return showtimeDate > now;
            }).sort((a, b) => new Date(a.bookingTime).getTime() - new Date(b.bookingTime).getTime());

            const past = allBookings.filter(b => {
                 const [hours, minutes] = b.showtime.split(':').map(Number);
                const showtimeDate = new Date();
                showtimeDate.setHours(hours, minutes, 0, 0);
                return showtimeDate <= now;
            }).sort((a, b) => new Date(b.bookingTime).getTime() - new Date(a.bookingTime).getTime());

            setUpcomingBookings(upcoming);
            setPastBookings(past);
        } catch (error) {
            console.error("Failed to load bookings from local storage", error);
        } finally {
            setIsLoading(false);
        }
    }, []);

    const BookingCard = ({ booking }: { booking: Booking }) => (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-xl">{booking.movieTitle}</CardTitle>
                <CardDescription>
                    Booked on {new Date(booking.bookingTime).toLocaleDateString()}
                </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-2 text-sm">
                 <div className="flex items-center"><Clock className="w-4 h-4 mr-2 text-primary" /> Showtime: <strong>{booking.showtime}</strong></div>
                 <div className="flex items-center"><Armchair className="w-4 h-4 mr-2 text-primary" /> Seats: <strong>{booking.seats.join(', ')}</strong></div>
                 <div className="flex items-center"><Ticket className="w-4 h-4 mr-2 text-primary" /> Price: <strong>${booking.totalPrice.toFixed(2)}</strong></div>
            </CardContent>
        </Card>
    );
    
    const EmptyState = ({title, message}: {title: string, message: string}) => (
        <div className="text-center py-16">
            <Film className="mx-auto h-12 w-12 text-muted-foreground" />
            <h3 className="mt-4 text-lg font-semibold font-headline">{title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{message}</p>
        </div>
    );

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-4xl font-headline font-bold mb-8">My Bookings</h1>
            <Tabs defaultValue="upcoming">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
                    <TabsTrigger value="past">Past</TabsTrigger>
                </TabsList>
                <TabsContent value="upcoming">
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mt-4">
                        {isLoading ? (
                            <p>Loading bookings...</p>
                        ) : upcomingBookings.length > 0 ? (
                            upcomingBookings.map(b => <BookingCard key={b.id} booking={b} />)
                        ) : (
                            <div className="col-span-full">
                                <EmptyState title="No upcoming movies" message="Time to book a new adventure at the cinema!" />
                            </div>
                        )}
                    </div>
                </TabsContent>
                <TabsContent value="past">
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mt-4">
                         {isLoading ? (
                            <p>Loading bookings...</p>
                        ) : pastBookings.length > 0 ? (
                            pastBookings.map(b => <BookingCard key={b.id} booking={b} />)
                        ) : (
                            <div className="col-span-full">
                                <EmptyState title="No past bookings" message="Your movie history will appear here." />
                            </div>
                        )}
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    );
}
