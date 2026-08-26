
import React, { createContext, useContext, useState } from 'react';
import { toast } from 'sonner';

type Location = {
  id: string;
  name: string;
  state: string;
};

type Bus = {
  id: string;
  name: string;
  busNumber: string;
  operatorName: string;
  startTime: string;
  endTime: string;
  duration: string;
  price: number;
  type: 'AC' | 'Non-AC' | 'Deluxe' | 'Sleeper';
  rating: number;
  totalSeats: number;
  availableSeats: number;
  amenities: string[];
};

type SeatType = {
  id: string;
  number: string;
  isAvailable: boolean;
  type: 'window' | 'aisle' | 'middle';
  deck: 'upper' | 'lower';
  price: number;
};

type Passenger = {
  name: string;
  age: string;
  gender: 'Male' | 'Female' | 'Other';
  seatNumber: string;
};

type BookingDetails = {
  bookingId?: string;
  fromLocation: Location | null;
  toLocation: Location | null;
  date: Date | null;
  selectedBus: Bus | null;
  selectedSeats: SeatType[];
  passengers: Passenger[];
  totalAmount: number;
  bookingDate?: Date;
  status?: 'confirmed' | 'pending' | 'cancelled';
};

interface BookingContextType {
  bookingDetails: BookingDetails;
  setFromLocation: (location: Location) => void;
  setToLocation: (location: Location) => void;
  setDate: (date: Date) => void;
  setSelectedBus: (bus: Bus) => void;
  addSelectedSeat: (seat: SeatType) => void;
  removeSelectedSeat: (seatId: string) => void;
  addPassenger: (passenger: Passenger) => void;
  removePassenger: (index: number) => void;
  updatePassenger: (index: number, passenger: Passenger) => void;
  confirmBooking: () => Promise<string>;
  resetBooking: () => void;
}

const initialBookingState: BookingDetails = {
  fromLocation: null,
  toLocation: null,
  date: null,
  selectedBus: null,
  selectedSeats: [],
  passengers: [],
  totalAmount: 0,
};

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const BookingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [bookingDetails, setBookingDetails] = useState<BookingDetails>(initialBookingState);

  const setFromLocation = (location: Location) => {
    setBookingDetails(prev => ({ ...prev, fromLocation: location }));
  };

  const setToLocation = (location: Location) => {
    setBookingDetails(prev => ({ ...prev, toLocation: location }));
  };

  const setDate = (date: Date) => {
    setBookingDetails(prev => ({ ...prev, date }));
  };

  const setSelectedBus = (bus: Bus) => {
    setBookingDetails(prev => ({ ...prev, selectedBus: bus }));
  };

  const addSelectedSeat = (seat: SeatType) => {
    if (bookingDetails.selectedSeats.length >= 5) {
      toast.error('You can select up to 5 seats only');
      return;
    }
    
    setBookingDetails(prev => ({
      ...prev,
      selectedSeats: [...prev.selectedSeats, seat],
      totalAmount: prev.totalAmount + seat.price
    }));
  };

  const removeSelectedSeat = (seatId: string) => {
    const seatToRemove = bookingDetails.selectedSeats.find(seat => seat.id === seatId);
    
    if (seatToRemove) {
      setBookingDetails(prev => ({
        ...prev,
        selectedSeats: prev.selectedSeats.filter(seat => seat.id !== seatId),
        totalAmount: prev.totalAmount - seatToRemove.price
      }));
    }
  };

  const addPassenger = (passenger: Passenger) => {
    setBookingDetails(prev => ({
      ...prev,
      passengers: [...prev.passengers, passenger]
    }));
  };

  const removePassenger = (index: number) => {
    setBookingDetails(prev => ({
      ...prev,
      passengers: prev.passengers.filter((_, i) => i !== index)
    }));
  };

  const updatePassenger = (index: number, passenger: Passenger) => {
    setBookingDetails(prev => {
      const newPassengers = [...prev.passengers];
      newPassengers[index] = passenger;
      return {
        ...prev,
        passengers: newPassengers
      };
    });
  };

  const confirmBooking = async (): Promise<string> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const bookingId = `BK${Math.random().toString(36).substring(2, 9).toUpperCase()}`;
    
    setBookingDetails(prev => ({
      ...prev,
      bookingId,
      bookingDate: new Date(),
      status: 'confirmed'
    }));
    
    return bookingId;
  };

  const resetBooking = () => {
    setBookingDetails(initialBookingState);
  };

  return (
    <BookingContext.Provider
      value={{
        bookingDetails,
        setFromLocation,
        setToLocation,
        setDate,
        setSelectedBus,
        addSelectedSeat,
        removeSelectedSeat,
        addPassenger,
        removePassenger,
        updatePassenger,
        confirmBooking,
        resetBooking
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (context === undefined) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
};
