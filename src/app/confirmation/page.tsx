"use client";

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { CheckCircle, Home, Ticket } from 'lucide-react';
import type { Booking } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';

function ConfirmationContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const [booking, setBooking] = useState<Booking | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const bookingId = searchParams.get('bookingId');
        if (!bookingId) {
            router.push('/');
            return;
        }

        try {
            const allBookings = JSON.parse(localStorage.getItem('userBookings') || '[]');
            const currentBooking = allBookings.find((b: Booking) => b.id === bookingId);
            if (currentBooking) {
                setBooking(currentBooking);
            } else {
                router.push('/');
            }
        } catch (error) {
            router.push('/');
        } finally {
            setLoading(false);
        }
    }, [searchParams, router]);

    if (loading) {
        return <Card className="w-full max-w-lg mx-auto">
            <CardHeader className="items-center text-center">
                <Skeleton className="h-12 w-12 rounded-full" />
                <Skeleton className="h-8 w-48 mt-4" />
                <Skeleton className="h-4 w-64 mt-2" />
            </CardHeader>
            <CardContent className="space-y-4">
                 <Skeleton className="h-5 w-full" />
                 <Skeleton className="h-5 w-full" />
                 <Skeleton className="h-5 w-full" />
                 <Skeleton className="h-5 w-full" />
            </CardContent>
            <CardFooter className="flex justify-between">
                <Skeleton className="h-10 w-32" />
                <Skeleton className="h-10 w-32" />
            </CardFooter>
        </Card>;
    }

    if (!booking) {
        return null; // Or some error state
    }

    return (
        <Card className="w-full max-w-lg mx-auto animate-in fade-in-50">
            <CardHeader className="items-center text-center">
                <CheckCircle className="h-12 w-12 text-green-500" />
                <CardTitle className="text-2xl font-headline mt-4">Booking Confirmed!</CardTitle>
                <CardDescription>Your tickets are reserved. Enjoy the show!</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    <div className="p-4 rounded-lg border bg-muted/50">
                        <h3 className="font-semibold text-lg">{booking.movieTitle}</h3>
                        <div className="text-sm text-muted-foreground">
                            {new Date(booking.bookingTime).toLocaleString()}
                        </div>
                    </div>
                    <Separator />
                    <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Showtime</span>
                        <span className="font-semibold">{booking.showtime}</span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Seats</span>
                        <div className="flex flex-wrap gap-1">
                            {booking.seats.map(seat => <Badge key={seat} variant="secondary">{seat}</Badge>)}
                        </div>
                    </div>
                    <Separator />
                    <div className="flex justify-between items-center text-xl font-bold">
                        <span>Total Paid</span>
                        <span>${booking.totalPrice.toFixed(2)}</span>
                    </div>
                </div>
            </CardContent>
            <CardFooter className="flex flex-col sm:flex-row justify-between gap-2">
                <Button variant="outline" asChild className="w-full sm:w-auto">
                    <Link href="/"><Home className="mr-2 h-4 w-4" />Back to Home</Link>
                </Button>
                <Button asChild className="w-full sm:w-auto">
                    <Link href="/dashboard"><Ticket className="mr-2 h-4 w-4" />View My Bookings</Link>
                </Button>
            </CardFooter>
        </Card>
    );
}


export default function ConfirmationPage() {
    return (
        <div className="container mx-auto px-4 py-12 flex items-center justify-center min-h-[calc(100vh-10rem)]">
            <Suspense fallback={<div>Loading...</div>}>
                <ConfirmationContent />
            </Suspense>
        </div>
    );
}
