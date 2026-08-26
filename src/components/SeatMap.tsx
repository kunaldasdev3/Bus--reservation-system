
import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { useBooking } from '@/context/BookingContext';
import { toast } from 'sonner';

interface Seat {
  id: string;
  number: string;
  isAvailable: boolean;
  type: 'window' | 'aisle' | 'middle';
  deck: 'upper' | 'lower';
  price: number;
}

interface SeatMapProps {
  seats: Seat[];
  maxSeats?: number;
}

export const SeatMap: React.FC<SeatMapProps> = ({ seats, maxSeats = 5 }) => {
  const [upperDeckSeats, setUpperDeckSeats] = useState<Seat[]>([]);
  const [lowerDeckSeats, setLowerDeckSeats] = useState<Seat[]>([]);
  const { bookingDetails, addSelectedSeat, removeSelectedSeat } = useBooking();
  const { selectedSeats } = bookingDetails;
  
  useEffect(() => {
    // Separate seats by deck
    const upper = seats.filter(seat => seat.deck === 'upper');
    const lower = seats.filter(seat => seat.deck === 'lower');
    
    setUpperDeckSeats(upper);
    setLowerDeckSeats(lower);
  }, [seats]);

  const isSelected = (seatId: string) => {
    return selectedSeats.some(seat => seat.id === seatId);
  };

  const handleSeatClick = (seat: Seat) => {
    if (!seat.isAvailable) {
      return;
    }
    
    if (isSelected(seat.id)) {
      removeSelectedSeat(seat.id);
    } else {
      if (selectedSeats.length >= maxSeats) {
        toast.error(`You can select a maximum of ${maxSeats} seats.`);
        return;
      }
      addSelectedSeat(seat);
    }
  };

  const renderSeatGroup = (deckSeats: Seat[], deckName: string) => {
    // Calculate total rows
    const totalRows = Math.ceil(deckSeats.length / 4);
    
    // Create rows array with seat positions
    const rows = Array.from({ length: totalRows }, (_, rowIndex) => {
      const rowSeats = deckSeats.slice(rowIndex * 4, (rowIndex + 1) * 4);
      return {
        rowNumber: rowIndex + 1,
        seats: rowSeats,
      };
    });

    return (
      <div>
        <h3 className="font-medium text-gray-700 mb-4">{deckName} Deck</h3>
        <div className="flex mb-2">
          <div className="w-8 flex items-center justify-center">
            <span className="text-sm text-gray-500">Row</span>
          </div>
          <div className="flex-1 flex justify-between px-2">
            <div className="flex space-x-2">
              <div className="w-10 h-4"></div>
              <div className="w-10 h-4"></div>
            </div>
            <div className="flex space-x-2">
              <div className="w-10 h-4"></div>
              <div className="w-10 h-4"></div>
            </div>
          </div>
        </div>
        
        <div className="space-y-2">
          {rows.map((row) => (
            <div key={row.rowNumber} className="flex">
              <div className="w-8 flex items-center justify-center">
                <span className="text-sm text-gray-500">{row.rowNumber}</span>
              </div>
              <div className="flex-1 flex justify-between px-2">
                <div className="flex space-x-2">
                  {row.seats.slice(0, 2).map((seat, i) => (
                    <button
                      key={seat.id || `empty-${i}`}
                      onClick={() => seat.id && handleSeatClick(seat)}
                      disabled={seat.id ? !seat.isAvailable : true}
                      className={cn(
                        "w-10 h-10 rounded-md flex items-center justify-center text-sm transition-colors duration-200",
                        !seat.id && "invisible",
                        seat.id && !seat.isAvailable && "bg-red-100 text-red-500 cursor-not-allowed",
                        seat.id && seat.isAvailable && !isSelected(seat.id) && "bg-gray-100 text-gray-700 hover:bg-gray-200",
                        seat.id && isSelected(seat.id) && "bg-green-500 text-white"
                      )}
                      title={seat.id ? `Seat ${seat.number} - ₹${seat.price}` : ''}
                    >
                      {seat.id && seat.number}
                    </button>
                  ))}
                </div>
                <div className="flex space-x-2">
                  {row.seats.slice(2, 4).map((seat, i) => (
                    <button
                      key={seat.id || `empty-${i + 2}`}
                      onClick={() => seat.id && handleSeatClick(seat)}
                      disabled={seat.id ? !seat.isAvailable : true}
                      className={cn(
                        "w-10 h-10 rounded-md flex items-center justify-center text-sm transition-colors duration-200",
                        !seat.id && "invisible",
                        seat.id && !seat.isAvailable && "bg-red-100 text-red-500 cursor-not-allowed",
                        seat.id && seat.isAvailable && !isSelected(seat.id) && "bg-gray-100 text-gray-700 hover:bg-gray-200",
                        seat.id && isSelected(seat.id) && "bg-green-500 text-white"
                      )}
                      title={seat.id ? `Seat ${seat.number} - ₹${seat.price}` : ''}
                    >
                      {seat.id && seat.number}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="mb-6">
        <h2 className="text-lg font-semibold mb-4">Select Your Seats (Up to 5)</h2>
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center">
            <div className="w-6 h-6 bg-gray-100 rounded-md mr-2"></div>
            <span className="text-sm text-gray-600">Available</span>
          </div>
          <div className="flex items-center">
            <div className="w-6 h-6 bg-green-500 rounded-md mr-2"></div>
            <span className="text-sm text-gray-600">Selected</span>
          </div>
          <div className="flex items-center">
            <div className="w-6 h-6 bg-red-100 rounded-md mr-2"></div>
            <span className="text-sm text-gray-600">Booked</span>
          </div>
        </div>
      </div>
      
      <div className="space-y-8">
        {upperDeckSeats.length > 0 && renderSeatGroup(upperDeckSeats, "Upper")}
        {lowerDeckSeats.length > 0 && renderSeatGroup(lowerDeckSeats, "Lower")}
      </div>
      
      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-sm text-gray-600">Selected: {selectedSeats.length} seats</p>
            <p className="text-sm font-medium">
              {selectedSeats.map(seat => seat.number).join(', ')}
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600">Total Amount</p>
            <p className="text-xl font-semibold text-voyager-700">
              ₹{bookingDetails.totalAmount}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
