
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { cn } from '@/lib/utils';
import { topIndianCities } from '@/lib/data';
import { format } from 'date-fns';
import { Calendar as CalendarIcon, MapPin, ChevronRight } from 'lucide-react';
import { useBooking } from '@/context/BookingContext';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'sonner';

export const SearchForm: React.FC = () => {
  const [fromQuery, setFromQuery] = useState('');
  const [toQuery, setToQuery] = useState('');
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [isFromOpen, setIsFromOpen] = useState(false);
  const [isToOpen, setIsToOpen] = useState(false);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  
  const navigate = useNavigate();
  const { setFromLocation, setToLocation, setDate: setBookingDate } = useBooking();
  const { isAuthenticated } = useAuth();

  const filteredFromCities = topIndianCities.filter(city => 
    city.name.toLowerCase().includes(fromQuery.toLowerCase()) || 
    city.state.toLowerCase().includes(fromQuery.toLowerCase())
  );
  
  const filteredToCities = topIndianCities.filter(city => 
    city.name.toLowerCase().includes(toQuery.toLowerCase()) || 
    city.state.toLowerCase().includes(toQuery.toLowerCase())
  );

  const handleFromSelect = (city: typeof topIndianCities[0]) => {
    setFromLocation(city);
    setFromQuery(city.name);
    setIsFromOpen(false);
  };

  const handleToSelect = (city: typeof topIndianCities[0]) => {
    setToLocation(city);
    setToQuery(city.name);
    setIsToOpen(false);
  };

  const handleDateSelect = (date: Date | undefined) => {
    if (date) {
      setDate(date);
      setBookingDate(date);
      setIsCalendarOpen(false);
    }
  };

  const handleSearch = () => {
    if (!fromQuery) {
      toast.error('Please select a departure city');
      return;
    }
    
    if (!toQuery) {
      toast.error('Please select a destination city');
      return;
    }
    
    if (!date) {
      toast.error('Please select a travel date');
      return;
    }
    
    if (fromQuery === toQuery) {
      toast.error('Departure and destination cities cannot be the same');
      return;
    }

    navigate('/bus-results');
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-6 animate-fade-in">
      <h2 className="text-xl font-semibold mb-6 text-center sm:text-start">Find Your Perfect Bus Journey</h2>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className="md:col-span-4">
          <div className="space-y-2">
            <Label htmlFor="from" className="font-medium">From</Label>
            <Popover open={isFromOpen} onOpenChange={setIsFromOpen}>
              <PopoverTrigger asChild>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                  <Input
                    id="from"
                    placeholder="Departure City"
                    className="pl-10"
                    value={fromQuery}
                    onChange={(e) => setFromQuery(e.target.value)}
                    onClick={() => setIsFromOpen(true)}
                  />
                </div>
              </PopoverTrigger>
              <PopoverContent className="p-0" align="start" sideOffset={8}>
                <Command>
                  <CommandInput placeholder="Search cities..." onValueChange={setFromQuery} />
                  <CommandList>
                    <CommandEmpty>No city found.</CommandEmpty>
                    <CommandGroup>
                      {filteredFromCities.map((city) => (
                        <CommandItem
                          key={city.id}
                          value={city.name}
                          onSelect={() => handleFromSelect(city)}
                        >
                          <div className="flex items-center">
                            <span>{city.name}</span>
                            <span className="ml-2 text-gray-400 text-xs">{city.state}</span>
                          </div>
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  </CommandList>
                </Command>
              </PopoverContent>
            </Popover>
          </div>
        </div>
        
        <div className="md:col-span-4">
          <div className="space-y-2">
            <Label htmlFor="to" className="font-medium">To</Label>
            <Popover open={isToOpen} onOpenChange={setIsToOpen}>
              <PopoverTrigger asChild>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                  <Input
                    id="to"
                    placeholder="Destination City"
                    className="pl-10"
                    value={toQuery}
                    onChange={(e) => setToQuery(e.target.value)}
                    onClick={() => setIsToOpen(true)}
                  />
                </div>
              </PopoverTrigger>
              <PopoverContent className="p-0" align="start" sideOffset={8}>
                <Command>
                  <CommandInput placeholder="Search cities..." onValueChange={setToQuery} />
                  <CommandList>
                    <CommandEmpty>No city found.</CommandEmpty>
                    <CommandGroup>
                      {filteredToCities.map((city) => (
                        <CommandItem
                          key={city.id}
                          value={city.name}
                          onSelect={() => handleToSelect(city)}
                        >
                          <div className="flex items-center">
                            <span>{city.name}</span>
                            <span className="ml-2 text-gray-400 text-xs">{city.state}</span>
                          </div>
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  </CommandList>
                </Command>
              </PopoverContent>
            </Popover>
          </div>
        </div>
        
        <div className="md:col-span-2">
          <div className="space-y-2">
            <Label htmlFor="date" className="font-medium">Date</Label>
            <Popover open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
              <PopoverTrigger asChild>
                <div className="relative">
                  <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                  <Input
                    id="date"
                    readOnly
                    className="pl-10 cursor-pointer"
                    value={date ? format(date, 'dd MMM yyyy') : 'Select a date'}
                    onClick={() => setIsCalendarOpen(true)}
                  />
                </div>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={handleDateSelect}
                  initialFocus
                  disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                  className={cn("pointer-events-auto p-3")}
                />
              </PopoverContent>
            </Popover>
          </div>
        </div>
        
        <div className="md:col-span-2 flex items-end">
          <Button 
            onClick={handleSearch} 
            className="w-full bg-voyager-600 hover:bg-voyager-700 text-white h-10"
          >
            <span>Search</span>
            <ChevronRight size={16} className="ml-1" />
          </Button>
        </div>
      </div>
    </div>
  );
};
