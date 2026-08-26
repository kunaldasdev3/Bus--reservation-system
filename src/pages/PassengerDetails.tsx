import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft, ArrowRight, Bus, MapPin, Calendar, Clock } from 'lucide-react';
import { format } from 'date-fns';
import { useBooking } from '@/context/BookingContext';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'sonner';

type PassengerError = {
  name?: string;
  age?: string;
  gender?: string;
}

type ErrorsType = {
  [key: number]: PassengerError;
}

const PassengerDetails = () => {
  const [passengers, setPassengers] = useState<Array<{name: string; age: string; gender: string; seatNumber: string}>>([]);
  const [errors, setErrors] = useState<ErrorsType>({}); 
  
  const navigate = useNavigate();
  const { bookingDetails, addPassenger, updatePassenger } = useBooking();
  const { fromLocation, toLocation, date, selectedBus, selectedSeats } = bookingDetails;
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (!isAuthenticated) {
      toast.error('Please log in to continue');
      navigate('/');
      return;
    }

    if (!selectedBus || selectedSeats.length === 0) {
      navigate('/seat-selection');
      return;
    }

    const initialPassengers = selectedSeats.map(seat => ({
      name: '',
      age: '',
      gender: '',
      seatNumber: seat.number
    }));

    setPassengers(initialPassengers);
  }, [selectedBus, selectedSeats, navigate, isAuthenticated]);

  const handleInputChange = (index: number, field: string, value: string) => {
    const updatedPassengers = [...passengers];
    updatedPassengers[index] = {
      ...updatedPassengers[index],
      [field]: value
    };
    setPassengers(updatedPassengers);
    
    if (errors[index] && errors[index][field as keyof PassengerError]) {
      const updatedErrors = { ...errors };
      delete updatedErrors[index][field as keyof PassengerError];
      setErrors(updatedErrors);
    }
  };

  const validatePassengers = () => {
    const newErrors: ErrorsType = {};
    let isValid = true;

    passengers.forEach((passenger, index) => {
      const passengerErrors: PassengerError = {};
      
      if (!passenger.name.trim()) {
        passengerErrors.name = 'Name is required';
        isValid = false;
      }
      
      if (!passenger.age.trim()) {
        passengerErrors.age = 'Age is required';
        isValid = false;
      } else if (isNaN(Number(passenger.age)) || Number(passenger.age) < 1 || Number(passenger.age) > 120) {
        passengerErrors.age = 'Enter a valid age';
        isValid = false;
      }
      
      if (!passenger.gender) {
        passengerErrors.gender = 'Gender is required';
        isValid = false;
      }
      
      if (Object.keys(passengerErrors).length > 0) {
        newErrors[index] = passengerErrors;
      }
    });

    setErrors(newErrors);
    return isValid;
  };

  const handleContinue = () => {
    if (!validatePassengers()) {
      toast.error('Please fill all required passenger details');
      return;
    }
    
    passengers.forEach((passenger, index) => {
      if (index < bookingDetails.passengers.length) {
        updatePassenger(index, {
          name: passenger.name,
          age: passenger.age,
          gender: passenger.gender as any,
          seatNumber: passenger.seatNumber
        });
      } else {
        addPassenger({
          name: passenger.name,
          age: passenger.age,
          gender: passenger.gender as any,
          seatNumber: passenger.seatNumber
        });
      }
    });
    
    navigate('/payment');
  };

  const handleBack = () => {
    navigate('/seat-selection');
  };

  if (!selectedBus || !fromLocation || !toLocation || !date || selectedSeats.length === 0) {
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
        Back to Seat Selection
      </Button>
      
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-8">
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
          
          <div className="space-y-6">
            <h2 className="text-xl font-semibold">Passenger Details</h2>
            
            {passengers.map((passenger, index) => (
              <Card key={index} className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-medium">Passenger {index + 1}</h3>
                  <div className="px-2 py-1 bg-voyager-100 text-voyager-700 rounded text-sm">
                    Seat {passenger.seatNumber}
                  </div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor={`name-${index}`}>Full Name</Label>
                    <Input
                      id={`name-${index}`}
                      value={passenger.name}
                      onChange={(e) => handleInputChange(index, 'name', e.target.value)}
                      placeholder="Enter passenger name"
                      className={errors[index]?.name ? 'border-red-300' : ''}
                    />
                    {errors[index]?.name && (
                      <p className="text-sm text-red-500">{errors[index]?.name}</p>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor={`age-${index}`}>Age</Label>
                    <Input
                      id={`age-${index}`}
                      value={passenger.age}
                      onChange={(e) => handleInputChange(index, 'age', e.target.value)}
                      placeholder="Enter age"
                      className={errors[index]?.age ? 'border-red-300' : ''}
                    />
                    {errors[index]?.age && (
                      <p className="text-sm text-red-500">{errors[index]?.age}</p>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor={`gender-${index}`}>Gender</Label>
                    <Select
                      value={passenger.gender}
                      onValueChange={(value) => handleInputChange(index, 'gender', value)}
                    >
                      <SelectTrigger id={`gender-${index}`} className={errors[index]?.gender ? 'border-red-300' : ''}>
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Male">Male</SelectItem>
                        <SelectItem value="Female">Female</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors[index]?.gender && (
                      <p className="text-sm text-red-500">{errors[index]?.gender}</p>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
        
        <div className="md:col-span-4">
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
                  <p className="text-sm font-medium">{selectedSeats.length}</p>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {selectedSeats.map(seat => (
                    <div key={seat.id} className="px-2 py-1 bg-voyager-100 text-voyager-700 rounded text-sm">
                      {seat.number}
                    </div>
                  ))}
                </div>
                
                <div className="flex justify-between font-medium">
                  <p>Total Amount</p>
                  <p className="text-voyager-700">₹{bookingDetails.totalAmount}</p>
                </div>
              </div>
            </div>
            
            <Button
              onClick={handleContinue}
              className="w-full bg-voyager-600 hover:bg-voyager-700 text-white"
            >
              Continue to Payment
              <ArrowRight size={16} className="ml-2" />
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default PassengerDetails;
