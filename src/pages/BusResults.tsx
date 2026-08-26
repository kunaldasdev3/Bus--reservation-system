
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { BusList } from '@/components/BusList';
import { Card } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { format } from 'date-fns';
import { useBooking } from '@/context/BookingContext';
import { generateBuses } from '@/lib/data';
import { ArrowLeft, Calendar, MapPin } from 'lucide-react';

const BusResults = () => {
  const [loading, setLoading] = useState(true);
  const [buses, setBuses] = useState<any[]>([]);
  const [filteredBuses, setFilteredBuses] = useState<any[]>([]);
  const [priceRange, setPriceRange] = useState([500, 3000]);
  const [busTypes, setBusTypes] = useState({
    AC: true,
    'Non-AC': true,
    Deluxe: true,
    Sleeper: true,
  });
  const [departureTime, setDepartureTime] = useState({
    morning: true,
    afternoon: true,
    evening: true,
    night: true,
  });

  const navigate = useNavigate();
  const { bookingDetails } = useBooking();
  const { fromLocation, toLocation, date } = bookingDetails;

  useEffect(() => {
    if (!fromLocation || !toLocation || !date) {
      navigate('/');
      return;
    }

    // Simulate API call to get buses
    const fetchBuses = async () => {
      setLoading(true);
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const generatedBuses = generateBuses(fromLocation.name, toLocation.name, date, 15);
      setBuses(generatedBuses);
      setFilteredBuses(generatedBuses);
      setLoading(false);
    };

    fetchBuses();
  }, [fromLocation, toLocation, date, navigate]);

  useEffect(() => {
    if (buses.length === 0) return;

    const filtered = buses.filter(bus => {
      // Check price range
      if (bus.price < priceRange[0] || bus.price > priceRange[1]) return false;
      
      // Check bus type
      if (!busTypes[bus.type as keyof typeof busTypes]) return false;
      
      // Check departure time
      const hour = parseInt(bus.startTime.split(':')[0]);
      if (
        (!departureTime.morning && hour >= 5 && hour < 12) ||
        (!departureTime.afternoon && hour >= 12 && hour < 17) ||
        (!departureTime.evening && hour >= 17 && hour < 21) ||
        (!departureTime.night && (hour >= 21 || hour < 5))
      ) {
        return false;
      }
      
      return true;
    });

    setFilteredBuses(filtered);
  }, [buses, priceRange, busTypes, departureTime]);

  const handlePriceChange = (value: number[]) => {
    setPriceRange(value);
  };

  const handleBusTypeChange = (type: keyof typeof busTypes) => {
    setBusTypes(prev => ({
      ...prev,
      [type]: !prev[type],
    }));
  };

  const handleDepartureTimeChange = (time: keyof typeof departureTime) => {
    setDepartureTime(prev => ({
      ...prev,
      [time]: !prev[time],
    }));
  };

  const goBack = () => {
    navigate('/');
  };

  return (
    <div className="container-custom py-8">
      <Button
        variant="ghost"
        onClick={goBack}
        className="mb-6 text-voyager-600 hover:text-voyager-700 hover:bg-voyager-50 -ml-2"
      >
        <ArrowLeft size={16} className="mr-2" />
        Back to Search
      </Button>
      
      {/* Route Info */}
      <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between">
          <div className="flex items-center space-x-1">
            <MapPin size={18} className="text-voyager-600" />
            <span className="font-medium">{fromLocation?.name}</span>
            <span className="mx-2">→</span>
            <MapPin size={18} className="text-voyager-600" />
            <span className="font-medium">{toLocation?.name}</span>
          </div>
          <div className="flex items-center mt-2 sm:mt-0">
            <Calendar size={18} className="text-voyager-600 mr-1" />
            <span>{date ? format(date, 'EEEE, d MMMM yyyy') : ''}</span>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Filters */}
        <div className="md:col-span-1">
          <Card className="p-6 sticky top-24">
            <h2 className="text-lg font-semibold mb-6">Filters</h2>
            
            <div className="space-y-6">
              {/* Price Range */}
              <div>
                <h3 className="text-sm font-medium mb-4">Price Range</h3>
                <Slider
                  value={priceRange}
                  min={500}
                  max={3000}
                  step={100}
                  onValueChange={handlePriceChange}
                  className="mb-2"
                />
                <div className="flex justify-between text-sm text-gray-500">
                  <span>₹{priceRange[0]}</span>
                  <span>₹{priceRange[1]}</span>
                </div>
              </div>
              
              {/* Bus Type */}
              <div>
                <h3 className="text-sm font-medium mb-3">Bus Type</h3>
                <div className="space-y-2">
                  {Object.keys(busTypes).map((type) => (
                    <div key={type} className="flex items-center">
                      <Checkbox
                        id={`bus-type-${type}`}
                        checked={busTypes[type as keyof typeof busTypes]}
                        onCheckedChange={() => handleBusTypeChange(type as keyof typeof busTypes)}
                        className="mr-2"
                      />
                      <Label htmlFor={`bus-type-${type}`} className="text-sm text-gray-700">
                        {type}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Departure Time */}
              <div>
                <h3 className="text-sm font-medium mb-3">Departure Time</h3>
                <div className="space-y-2">
                  <div className="flex items-center">
                    <Checkbox
                      id="departure-morning"
                      checked={departureTime.morning}
                      onCheckedChange={() => handleDepartureTimeChange('morning')}
                      className="mr-2"
                    />
                    <Label htmlFor="departure-morning" className="text-sm text-gray-700">
                      Morning (5:00 - 11:59)
                    </Label>
                  </div>
                  <div className="flex items-center">
                    <Checkbox
                      id="departure-afternoon"
                      checked={departureTime.afternoon}
                      onCheckedChange={() => handleDepartureTimeChange('afternoon')}
                      className="mr-2"
                    />
                    <Label htmlFor="departure-afternoon" className="text-sm text-gray-700">
                      Afternoon (12:00 - 16:59)
                    </Label>
                  </div>
                  <div className="flex items-center">
                    <Checkbox
                      id="departure-evening"
                      checked={departureTime.evening}
                      onCheckedChange={() => handleDepartureTimeChange('evening')}
                      className="mr-2"
                    />
                    <Label htmlFor="departure-evening" className="text-sm text-gray-700">
                      Evening (17:00 - 20:59)
                    </Label>
                  </div>
                  <div className="flex items-center">
                    <Checkbox
                      id="departure-night"
                      checked={departureTime.night}
                      onCheckedChange={() => handleDepartureTimeChange('night')}
                      className="mr-2"
                    />
                    <Label htmlFor="departure-night" className="text-sm text-gray-700">
                      Night (21:00 - 4:59)
                    </Label>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
        
        {/* Bus List */}
        <div className="md:col-span-3">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold">
              {loading ? 'Finding buses...' : `${filteredBuses.length} Buses Available`}
            </h2>
          </div>
          
          <BusList buses={filteredBuses} loading={loading} />
        </div>
      </div>
    </div>
  );
};

export default BusResults;
