
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { SeatMap } from '@/components/SeatMap';
import { ArrowLeft, ArrowRight, Bus, MapPin, Calendar, Clock, User } from 'lucide-react';
import { format } from 'date-fns';
import { useBooking } from '@/context/BookingContext';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'sonner';
import { generateSeats } from '@/lib/data';

const SeatSelection = () => {
  const [seats, setSeats] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  const navigate = useNavigate();
  const { bookingDetails } = useBooking();
  const { fromLocation, toLocation, date, selectedBus, selectedSeats } = bookingDetails;
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (!selectedBus) {
      navigate('/bus-results');
      return;
    }

    // Generate random seats
    const fetchSeats = async () => {
      setLoading(true);
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const generatedSeats = generateSeats(selectedBus.id, selectedBus.availableSeats, selectedBus.totalSeats);
      setSeats(generatedSeats);
      setLoading(false);
    };

    fetchSeats();
  }, [selectedBus, navigate]);

  const handleBack = () => {
    navigate('/bus-results');
  };

  const handleContinue = () => {
    if (!isAuthenticated) {
      toast.error('Please log in to continue with booking', {
        description: 'You need to be logged in to book tickets'
      });
      return;
    }
    
    if (selectedSeats.length === 0) {
      toast.error('Please select at least one seat to continue');
      return;
    }
    
    navigate('/passenger-details');
  };

  if (!selectedBus || !fromLocation || !toLocation || !date) {
    return null;
  }

  return (
    <div className="container-custom py-8">
      <Button
        variant="ghost"
        onClick={handleBack}
        className="mb-6 text-voyager-600 hover:text-voyager-700 hover:bg-voyager-50 -ml-2"
      >
        <ArrowLeft size={16} className="mr-2" />
        Back to Bus Selection
      </Button>
      
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-8">
          {/* Bus Details */}
          <Card className="p-6 mb-6">
            <div className="flex flex-col space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">{selectedBus.name}</h2>
                <span className="text-sm text-gray-500">{selectedBus.busNumber}</span>
              </div>
              
              <div className="flex items-center text-sm text-gray-500">
                <Bus size={16} className="mr-2" />
                <span>{selectedBus.operatorName}</span>
                <span className="mx-2">•</span>
                <span>{selectedBus.type}</span>
              </div>
              
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex items-center space-x-1">
                  <MapPin size={16} className="text-voyager-600" />
                  <span>{fromLocation.name}</span>
                  <ArrowRight size={14} className="mx-1" />
                  <MapPin size={16} className="text-voyager-600" />
                  <span>{toLocation.name}</span>
                </div>
                
                <div className="flex items-center">
                  <Calendar size={16} className="text-voyager-600 mr-1" />
                  <span>{format(date, 'd MMM yyyy')}</span>
                  <span className="mx-2">•</span>
                  <Clock size={16} className="text-voyager-600 mr-1" />
                  <span>{selectedBus.startTime} - {selectedBus.endTime}</span>
                </div>
              </div>
            </div>
          </Card>
          
          {/* Seat Selection */}
          {loading ? (
            <Card className="p-6 animate-pulse h-96">
              <div className="h-8 bg-gray-200 rounded w-1/4 mb-8"></div>
              <div className="grid grid-cols-5 gap-4">
                {Array.from({ length: 30 }).map((_, i) => (
                  <div key={i} className="h-10 bg-gray-200 rounded"></div>
                ))}
              </div>
            </Card>
          ) : (
            <SeatMap seats={seats} />
          )}
        </div>
        
        <div className="md:col-span-4">
          {/* Booking Summary */}
          <Card className="p-6 sticky top-24">
            <h3 className="text-lg font-semibold mb-4">Booking Summary</h3>
            
            <div className="space-y-4 mb-6">
              <div className="pb-4 border-b border-gray-100">
                <p className="text-sm text-gray-500 mb-1">Bus</p>
                <p className="font-medium">{selectedBus.name} ({selectedBus.type})</p>
              </div>
              
              <div className="pb-4 border-b border-gray-100">
                <p className="text-sm text-gray-500 mb-1">Journey</p>
                <div className="flex items-center">
                  <span className="font-medium">{fromLocation.name}</span>
                  <ArrowRight size={14} className="mx-2 text-gray-400" />
                  <span className="font-medium">{toLocation.name}</span>
                </div>
                <p className="text-sm mt-1">{format(date, 'EEEE, d MMMM yyyy')}</p>
              </div>
              
              <div className="pb-4 border-b border-gray-100">
                <p className="text-sm text-gray-500 mb-1">Departure</p>
                <p className="font-medium">{selectedBus.startTime}</p>
              </div>
              
              <div>
                <div className="flex justify-between mb-3">
                  <p className="text-sm text-gray-500">Selected Seats</p>
                  <p className="text-sm font-medium">{selectedSeats.length ? selectedSeats.length : '0'}</p>
                </div>
                
                {selectedSeats.length > 0 ? (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {selectedSeats.map(seat => (
                      <div key={seat.id} className="px-2 py-1 bg-voyager-100 text-voyager-700 rounded text-sm">
                        {seat.number}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-gray-500 mb-4">No seats selected yet</p>
                )}
                
                <div className="flex justify-between font-medium">
                  <p>Total Amount</p>
                  <p className="text-voyager-700">₹{bookingDetails.totalAmount}</p>
                </div>
              </div>
            </div>
            
            <Button
              onClick={handleContinue}
              className="w-full bg-voyager-600 hover:bg-voyager-700 text-white"
              disabled={selectedSeats.length === 0}
            >
              {!isAuthenticated ? (
                <>
                  <User size={16} className="mr-2" />
                  Login to Continue
                </>
              ) : (
                <>
                  Continue
                  <ArrowRight size={16} className="ml-2" />
                </>
              )}
            </Button>
            
            {selectedSeats.length === 0 && (
              <p className="text-center text-xs text-gray-500 mt-2">
                Please select at least one seat to continue
              </p>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};

export default SeatSelection;
