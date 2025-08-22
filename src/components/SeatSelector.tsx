"use client";

import { useState, useMemo } from 'react';
import { cn } from '@/lib/utils';
import { Armchair } from 'lucide-react';

interface SeatSelectorProps {
  selectedSeats: string[];
  onSeatSelected: (seatId: string) => void;
}

const rows = ['A', 'B', 'C', 'D', 'E', 'F'];
const cols = 10;

export default function SeatSelector({ selectedSeats, onSeatSelected }: SeatSelectorProps) {
  // In a real app, this would come from a database
  const [bookedSeats] = useState(['A3', 'B5', 'B6', 'C7', 'E8', 'F2']);

  const seats = useMemo(() => {
    const seatGrid: { id: string; status: 'available' | 'booked' | 'selected' }[] = [];
    rows.forEach(row => {
      for (let i = 1; i <= cols; i++) {
        const seatId = `${row}${i}`;
        let status: 'available' | 'booked' | 'selected' = 'available';
        if (bookedSeats.includes(seatId)) {
          status = 'booked';
        } else if (selectedSeats.includes(seatId)) {
          status = 'selected';
        }
        seatGrid.push({ id: seatId, status });
      }
    });
    return seatGrid;
  }, [bookedSeats, selectedSeats]);

  return (
    <div className="p-4 rounded-lg bg-background border">
        <div className="mb-4 bg-foreground/10 h-2 rounded-md w-1/2 mx-auto" aria-hidden="true"></div>
        <p className="text-center text-sm text-muted-foreground mb-4">Screen</p>

        <div className="grid grid-cols-10 gap-2">
            {seats.map(({ id, status }) => (
            <button
                key={id}
                onClick={() => onSeatSelected(id)}
                disabled={status === 'booked'}
                className={cn(
                'relative w-full aspect-square rounded-md flex items-center justify-center transition-all duration-200 transform hover:scale-110',
                status === 'available' && 'bg-muted hover:bg-muted/80',
                status === 'selected' && 'bg-accent text-accent-foreground scale-110 shadow-lg',
                status === 'booked' && 'bg-foreground/20 cursor-not-allowed'
                )}
                aria-label={`Seat ${id}, ${status}`}
            >
                <Armchair className="w-4 h-4" />
            </button>
            ))}
        </div>

        <div className="flex justify-center gap-4 mt-6 text-sm">
            <div className="flex items-center"><div className="w-4 h-4 rounded bg-muted border mr-2"></div>Available</div>
            <div className="flex items-center"><div className="w-4 h-4 rounded bg-accent border mr-2"></div>Selected</div>
            <div className="flex items-center"><div className="w-4 h-4 rounded bg-foreground/20 border mr-2"></div>Booked</div>
        </div>
    </div>
  );
}
