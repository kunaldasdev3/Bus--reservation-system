
// Mock data for locations
export const topIndianCities = [
  { id: '1', name: 'Mumbai', state: 'Maharashtra' },
  { id: '2', name: 'Delhi', state: 'Delhi' },
  { id: '3', name: 'Bangalore', state: 'Karnataka' },
  { id: '4', name: 'Hyderabad', state: 'Telangana' },
  { id: '5', name: 'Chennai', state: 'Tamil Nadu' },
  { id: '6', name: 'Kolkata', state: 'West Bengal' },
  { id: '7', name: 'Ahmedabad', state: 'Gujarat' },
  { id: '8', name: 'Pune', state: 'Maharashtra' },
  { id: '9', name: 'Jaipur', state: 'Rajasthan' },
  { id: '10', name: 'Lucknow', state: 'Uttar Pradesh' },
  { id: '11', name: 'Kanpur', state: 'Uttar Pradesh' },
  { id: '12', name: 'Nagpur', state: 'Maharashtra' },
  { id: '13', name: 'Indore', state: 'Madhya Pradesh' },
  { id: '14', name: 'Thane', state: 'Maharashtra' },
  { id: '15', name: 'Bhopal', state: 'Madhya Pradesh' },
  { id: '16', name: 'Visakhapatnam', state: 'Andhra Pradesh' },
  { id: '17', name: 'Patna', state: 'Bihar' },
  { id: '18', name: 'Vadodara', state: 'Gujarat' },
  { id: '19', name: 'Ghaziabad', state: 'Uttar Pradesh' },
  { id: '20', name: 'Ludhiana', state: 'Punjab' },
];

// Function to generate random buses
export const generateBuses = (from: string, to: string, date: Date, count = 10) => {
  const busTypes = ['AC', 'Non-AC', 'Deluxe', 'Sleeper'] as const;
  const amenities = ['WiFi', 'USB Charging', 'Water Bottle', 'Blanket', 'Reading Light', 'Snacks', 'TV'];
  
  const buses = Array.from({ length: count }, (_, i) => {
    const id = `bus-${i + 1}`;
    const randomType = busTypes[Math.floor(Math.random() * busTypes.length)];
    const basePrice = randomType === 'AC' ? 1200 : randomType === 'Deluxe' ? 1500 : randomType === 'Sleeper' ? 1800 : 800;
    const randomPrice = basePrice + Math.floor(Math.random() * 500);
    
    // Generate random times
    const startHour = 6 + Math.floor(Math.random() * 15); // Between 6 AM and 9 PM
    const startMinute = Math.floor(Math.random() * 60);
    const durationHours = 4 + Math.floor(Math.random() * 10); // Between 4 and 14 hours
    
    const startTime = `${startHour.toString().padStart(2, '0')}:${startMinute.toString().padStart(2, '0')}`;
    
    // Calculate end time
    const endHour = (startHour + durationHours) % 24;
    const endTime = `${endHour.toString().padStart(2, '0')}:${startMinute.toString().padStart(2, '0')}`;
    
    // Random operator names based on Indian states
    const operators = [
      'Maharashtra Travels',
      'Delhi Express',
      'Karnataka Sarige',
      'Telangana Riders',
      'Tamil Express',
      'Bengal Travels',
      'Gujarat Volvo',
      'Rajasthan Roadways',
      'UP Roadways',
      'MP Travels'
    ];
    
    const randomOperator = operators[Math.floor(Math.random() * operators.length)];
    
    // Random bus names
    const busNames = [
      'Garuda',
      'Shatabdi',
      'Eagle',
      'Royal Cruiser',
      'Dolphin',
      'Ashok',
      'Rajdhani',
      'Volvo',
      'Duronto',
      'Surya'
    ];
    
    const randomBusName = busNames[Math.floor(Math.random() * busNames.length)];
    
    // Random bus number
    const randomBusNumber = `${['MH', 'DL', 'KA', 'TN', 'WB', 'GJ', 'RJ', 'UP', 'MP'][Math.floor(Math.random() * 9)]}${Math.floor(Math.random() * 90 + 10)}-${String.fromCharCode(65 + Math.floor(Math.random() * 26))}${String.fromCharCode(65 + Math.floor(Math.random() * 26))}-${Math.floor(Math.random() * 9000 + 1000)}`;
    
    // Random rating between 3.5 and 5.0
    const rating = 3.5 + Math.random() * 1.5;
    
    // Random seats
    const totalSeats = randomType === 'Sleeper' ? 30 : 40;
    const availableSeats = Math.floor(totalSeats * (0.3 + Math.random() * 0.5)); // Between 30% and 80% available
    
    // Random amenities
    const randomAmenities = amenities.filter(() => Math.random() > 0.5);
    
    return {
      id,
      name: randomBusName,
      busNumber: randomBusNumber,
      operatorName: randomOperator,
      startTime,
      endTime,
      duration: `${durationHours}h ${Math.floor(Math.random() * 60)}m`,
      price: randomPrice,
      type: randomType,
      rating: parseFloat(rating.toFixed(1)),
      totalSeats,
      availableSeats,
      amenities: randomAmenities,
    };
  });
  
  return buses;
};

// Function to generate random seats
export const generateSeats = (busId: string, availableSeats: number, totalSeats: number) => {
  const seatTypes = ['window', 'aisle', 'middle'] as const;
  const decks = ['lower', 'upper'] as const;
  
  const seats = Array.from({ length: totalSeats }, (_, i) => {
    const seatId = `${busId}-seat-${i + 1}`;
    const seatNumber = `${Math.floor(i / 4) + 1}${String.fromCharCode(65 + (i % 4))}`;
    const isAvailable = i >= totalSeats - availableSeats;
    const type = seatTypes[i % seatTypes.length];
    const deck = i < totalSeats / 2 ? 'lower' : 'upper';
    
    // Price variations based on seat type
    let price = 1000;
    if (type === 'window') price += 100;
    if (deck === 'upper') price += 50;
    
    return {
      id: seatId,
      number: seatNumber,
      isAvailable,
      type,
      deck,
      price
    };
  });
  
  // Shuffle the array to randomize available seats
  return seats.sort(() => Math.random() - 0.5);
};
