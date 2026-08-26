
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, Clock, ArrowRight, Wifi, Usb, Coffee, Tv, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useBooking } from '@/context/BookingContext';

interface Bus {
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
}

interface BusListProps {
  buses: Bus[];
  loading?: boolean;
}

const getAmenityIcon = (amenity: string) => {
  switch (amenity) {
    case 'WiFi':
      return <Wifi size={14} />;
    case 'USB Charging':
      return <Usb size={14} />;
    case 'Water Bottle':
      return <Coffee size={14} />;
    case 'TV':
      return <Tv size={14} />;
    case 'Snacks':
      return <Coffee size={14} />;
    default:
      return <Zap size={14} />;
  }
};

export const BusList: React.FC<BusListProps> = ({ buses, loading = false }) => {
  const navigate = useNavigate();
  const { setSelectedBus } = useBooking();

  const handleSelectBus = (bus: Bus) => {
    // Ensure the bus type is a valid enum value before setting it
    const validBus: Bus = {
      ...bus,
      type: bus.type as 'AC' | 'Non-AC' | 'Deluxe' | 'Sleeper'
    };
    setSelectedBus(validBus);
    navigate('/seat-selection');
  };

  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="p-6 animate-pulse">
            <div className="h-6 bg-gray-200 rounded w-1/4 mb-4"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              </div>
              <div className="space-y-2">
                <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              </div>
              <div className="space-y-2">
                <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                <div className="h-10 bg-gray-200 rounded w-full"></div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    );
  }

  if (buses.length === 0) {
    return (
      <Card className="p-8 text-center">
        <h3 className="text-lg font-medium mb-2">No buses found</h3>
        <p className="text-gray-500">Try changing your search criteria or dates.</p>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {buses.map((bus) => (
        <Card key={bus.id} className="p-6 hover:shadow-md transition-shadow duration-300 animate-fade-in">
          <div className="flex justify-between items-start mb-4 flex-wrap">
            <div>
              <h3 className="text-lg font-semibold">{bus.name}</h3>
              <p className="text-sm text-gray-500">{bus.operatorName}</p>
            </div>
            <Badge variant="outline" className={cn(
              "font-medium",
              bus.type === 'AC' ? 'bg-blue-50 text-blue-600 border-blue-200' :
              bus.type === 'Deluxe' ? 'bg-purple-50 text-purple-600 border-purple-200' :
              bus.type === 'Sleeper' ? 'bg-green-50 text-green-600 border-green-200' :
              'bg-gray-50 text-gray-600 border-gray-200'
            )}>
              {bus.type}
            </Badge>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <div className="flex items-center text-gray-600">
                <Clock size={16} className="mr-2" />
                <span className="text-sm">Duration: {bus.duration}</span>
              </div>
              
              <div className="flex items-center gap-2">
                <div>
                  <p className="font-medium">{bus.startTime}</p>
                  <p className="text-xs text-gray-500">Departure</p>
                </div>
                <ArrowRight size={14} className="text-gray-400 mx-1" />
                <div>
                  <p className="font-medium">{bus.endTime}</p>
                  <p className="text-xs text-gray-500">Arrival</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <div className="flex items-center">
                  <Star size={14} className="text-yellow-400 fill-yellow-400" />
                  <span className="text-sm ml-1 font-medium">{bus.rating}</span>
                </div>
                <span className="mx-2 text-gray-300">•</span>
                <span className="text-sm text-gray-600">{bus.busNumber}</span>
              </div>
            </div>
            
            <div className="space-y-2">
              <p className="text-sm text-gray-600">{bus.availableSeats} seats available</p>
              
              <div className="flex flex-wrap gap-2 mt-2">
                {bus.amenities.map((amenity, index) => (
                  <div key={index} className="flex items-center bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                    {getAmenityIcon(amenity)}
                    <span className="ml-1">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="flex flex-col items-end justify-between">
              <div className="text-right">
                <p className="text-xl font-semibold text-voyager-700">₹{bus.price}</p>
                <p className="text-xs text-gray-500">per person</p>
              </div>
              
              <Button 
                onClick={() => handleSelectBus(bus)}
                className="w-full md:w-auto bg-voyager-600 hover:bg-voyager-700 text-white mt-2"
              >
                Select Seats
              </Button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};
