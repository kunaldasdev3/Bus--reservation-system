
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { format } from 'date-fns';
import { useBooking } from '@/context/BookingContext';
import { useAuth } from '@/context/AuthContext';
import { Bus, Calendar, Clock, Download, MapPin, Phone, Home, CheckCircle, Ticket, User } from 'lucide-react';
import { toast } from 'sonner';

const Confirmation = () => {
  const navigate = useNavigate();
  const { bookingDetails, resetBooking } = useBooking();
  const { isAuthenticated, user } = useAuth();

  const { 
    bookingId, 
    fromLocation, 
    toLocation, 
    date, 
    selectedBus, 
    selectedSeats,
    passengers, 
    totalAmount,
    bookingDate,
    status
  } = bookingDetails;

  useEffect(() => {
    if (!isAuthenticated) {
      toast.error('Please log in to view your booking');
      navigate('/');
      return;
    }

    if (!bookingId || !selectedBus) {
      navigate('/');
    }
  }, [bookingId, selectedBus, isAuthenticated, navigate]);

  const handleNewBooking = () => {
    resetBooking();
    navigate('/');
  };

  const handleDownloadTicket = () => {
    toast.success('Ticket downloaded successfully');
  };

  const handleTrackBus = () => {
    toast.success('Live tracking feature will be available 2 hours before departure');
  };

  const handleCancelBooking = () => {
    toast('Booking cancellation', {
      description: 'Are you sure you want to cancel this booking?',
      action: {
        label: 'Confirm',
        onClick: () => {
          toast.success('Booking cancelled successfully. Refund will be processed in 3-5 working days.');
          navigate('/');
        },
      },
    });
  };

  if (!bookingId || !selectedBus || !fromLocation || !toLocation || !date) {
    return null;
  }

  return (
    <div className="container-custom py-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-4">
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
          <h1 className="text-2xl font-bold mb-2">Booking Confirmed!</h1>
          <p className="text-gray-600">
            Your booking has been confirmed and your tickets are ready.
          </p>
        </div>
        
        <Card className="p-6 mb-6 relative overflow-hidden">
          <div className="flex justify-between items-start mb-6">
            <div>
              <p className="text-sm text-gray-500">Booking ID</p>
              <p className="font-bold text-lg">{bookingId}</p>
            </div>
            <div className="bg-voyager-100 text-voyager-700 px-3 py-1 rounded-full text-sm font-medium">
              {status || 'Confirmed'}
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold mb-3">Journey Details</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-2">
                  <Calendar className="h-5 w-5 text-voyager-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium">{format(date, 'EEEE, d MMMM yyyy')}</p>
                    <p className="text-sm text-gray-500">Travel Date</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-2">
                  <Clock className="h-5 w-5 text-voyager-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium">{selectedBus.startTime} - {selectedBus.endTime} ({selectedBus.duration})</p>
                    <p className="text-sm text-gray-500">Travel Time</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-2">
                  <MapPin className="h-5 w-5 text-voyager-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-medium">{fromLocation.name}</p>
                      <span className="text-gray-400">→</span>
                      <p className="font-medium">{toLocation.name}</p>
                    </div>
                    <p className="text-sm text-gray-500">Route</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold mb-3">Bus Details</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-2">
                  <Bus className="h-5 w-5 text-voyager-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium">{selectedBus.name} ({selectedBus.type})</p>
                    <p className="text-sm text-gray-500">{selectedBus.operatorName}</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-2">
                  <Ticket className="h-5 w-5 text-voyager-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium">Bus Number: {selectedBus.busNumber}</p>
                    <p className="text-sm text-gray-500">Please verify before boarding</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-2">
                  <Phone className="h-5 w-5 text-voyager-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium">Helpline: +91 1800-XXX-XXXX</p>
                    <p className="text-sm text-gray-500">24x7 Customer Support</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <Separator className="my-6" />
          
          <h3 className="font-semibold mb-3">Passenger Details</h3>
          <div className="space-y-3">
            {passengers.map((passenger, index) => (
              <div key={index} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-voyager-100 flex items-center justify-center">
                    <User className="h-4 w-4 text-voyager-600" />
                  </div>
                  <div>
                    <p className="font-medium">{passenger.name}</p>
                    <p className="text-xs text-gray-500">
                      {passenger.age} yrs • {passenger.gender}
                    </p>
                  </div>
                </div>
                <div className="bg-voyager-600 text-white px-3 py-1 rounded text-sm">
                  Seat {passenger.seatNumber}
                </div>
              </div>
            ))}
          </div>
          
          <Separator className="my-6" />
          
          <div className="flex justify-between items-end">
            <div>
              <p className="text-sm text-gray-500">Total Amount Paid</p>
              <p className="text-2xl font-bold text-voyager-700">₹{totalAmount}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Booked On</p>
              <p className="font-medium">{bookingDate ? format(bookingDate, 'd MMM yyyy, HH:mm') : 'Just Now'}</p>
            </div>
          </div>
          
          {/* Visual elements */}
          <div className="absolute -left-4 top-1/2 w-8 h-8 bg-gray-100 rounded-full"></div>
          <div className="absolute -right-4 top-1/2 w-8 h-8 bg-gray-100 rounded-full"></div>
          <div className="absolute left-0 top-1/2 right-0 border-b border-dashed border-gray-200"></div>
        </Card>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Button 
            variant="outline" 
            className="border-voyager-600 text-voyager-600 hover:bg-voyager-50"
            onClick={handleDownloadTicket}
          >
            <Download className="mr-2 h-4 w-4" />
            Download Ticket
          </Button>
          
          <Button 
            variant="outline" 
            className="border-voyager-600 text-voyager-600 hover:bg-voyager-50"
            onClick={handleTrackBus}
          >
            <Bus className="mr-2 h-4 w-4" />
            Track Bus
          </Button>
          
          <Button 
            variant="outline" 
            className="border-red-600 text-red-600 hover:bg-red-50"
            onClick={handleCancelBooking}
          >
            Cancel Booking
          </Button>
          
          <Button 
            className="bg-voyager-600 hover:bg-voyager-700 text-white"
            onClick={handleNewBooking}
          >
            <Home className="mr-2 h-4 w-4" />
            New Booking
          </Button>
        </div>
        
        <div className="text-center text-sm text-gray-500">
          <p>
            A copy of this ticket has been sent to your registered email address.
            For any assistance, please contact our 24/7 customer support.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Confirmation;
