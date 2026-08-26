
import React from 'react';
import { Link } from 'react-router-dom';
import { SearchForm } from '@/components/SearchForm';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Shield, Clock, CreditCard, MapPin, Bus, Star, Award, HeadphonesIcon, PhoneCall } from 'lucide-react';

const Index = () => {
  // Popular Indian routes
  const popularRoutes = [
    { from: 'Delhi', to: 'Jaipur', image: 'https://images.unsplash.com/photo-1572445271230-a78b5944a659?q=80&w=300&auto=format&fit=crop' },
    { from: 'Mumbai', to: 'Pune', image: 'https://images.unsplash.com/photo-1567157577867-05ccb1388e66?q=80&w=300&auto=format&fit=crop' },
    { from: 'Bangalore', to: 'Chennai', image: 'https://images.unsplash.com/photo-1596420667316-84682a483129?q=80&w=300&auto=format&fit=crop' },
    { from: 'Hyderabad', to: 'Vijayawada', image: 'https://images.unsplash.com/photo-1588416499018-d8c415f11b80?q=80&w=300&auto=format&fit=crop' },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-voyager-50 to-white py-12 md:py-24">
        <div className="container-custom">
          <div className="max-w-2xl mb-12 md:mb-16 animate-slide-up">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
              Travel India with Comfort & Reliability
            </h1>
            <p className="text-lg text-gray-600 mb-6">
              Book bus tickets for 5000+ routes across India with India's #1 bus booking platform.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center">
                <Shield className="text-voyager-600 mr-2" size={20} />
                <span className="text-sm">Safe Travel</span>
              </div>
              <div className="flex items-center">
                <Clock className="text-voyager-600 mr-2" size={20} />
                <span className="text-sm">24/7 Service</span>
              </div>
              <div className="flex items-center">
                <CreditCard className="text-voyager-600 mr-2" size={20} />
                <span className="text-sm">Secure Payments</span>
              </div>
            </div>
          </div>
          
          <SearchForm />
        </div>
      </section>
      
      {/* Popular Routes Section */}
      <section className="py-16">
        <div className="container-custom">
          <h2 className="text-2xl font-semibold mb-8 text-center">Popular Routes in India</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularRoutes.map((route, index) => (
              <Card key={index} className="overflow-hidden group hover:shadow-lg transition-shadow duration-300 animate-fade-in">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={route.image}
                    alt={`${route.from} to ${route.to}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 p-4 text-white">
                    <div className="flex items-center mb-1">
                      <MapPin size={16} className="mr-1" />
                      <span className="text-lg font-semibold">{route.from}</span>
                    </div>
                    <div className="flex items-center">
                      <span className="text-xs">to</span>
                      <Bus size={14} className="mx-1" />
                      <span className="text-lg font-semibold">{route.to}</span>
                    </div>
                  </div>
                </div>
                <CardContent className="p-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-sm text-gray-500">Starting from</p>
                      <p className="text-lg font-semibold text-voyager-700">₹ {600 + Math.floor(Math.random() * 800)}</p>
                    </div>
                    <Button variant="outline" className="text-voyager-600 border-voyager-600 hover:bg-voyager-50">
                      Book Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      {/* Why Choose Us Section */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-semibold mb-4">Why Choose Voyager?</h2>
            <p className="text-gray-600">
              India's most trusted bus booking platform with millions of happy travelers
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-sm flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-voyager-100 rounded-full flex items-center justify-center mb-4">
                <Award className="text-voyager-600" size={28} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Premium Fleet</h3>
              <p className="text-gray-600">
                Travel in comfort with our well-maintained, modern buses equipped with top amenities.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-voyager-100 rounded-full flex items-center justify-center mb-4">
                <Shield className="text-voyager-600" size={28} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Safe & Secure</h3>
              <p className="text-gray-600">
                Your safety is our priority with verified operators and secure digital payment systems.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-voyager-100 rounded-full flex items-center justify-center mb-4">
                <HeadphonesIcon className="text-voyager-600" size={28} />
              </div>
              <h3 className="text-xl font-semibold mb-2">24/7 Support</h3>
              <p className="text-gray-600">
                Our customer service team is available round the clock to assist with your travel needs.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Customer Support Section */}
      <section className="py-16">
        <div className="container-custom">
          <div className="bg-voyager-50 rounded-xl overflow-hidden shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <h2 className="text-2xl md:text-3xl font-semibold mb-4">
                  Need Help with Your Booking?
                </h2>
                <p className="text-gray-600 mb-6">
                  Our customer support team is available 24/7 to assist you with any questions or concerns about your journey.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <div className="h-10 w-10 rounded-full bg-white flex items-center justify-center mr-3">
                      <PhoneCall className="text-voyager-600" size={20} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Call us at</p>
                      <p className="font-semibold">+91 1800-XXX-XXXX</p>
                    </div>
                  </div>
                  <Button className="bg-voyager-600 hover:bg-voyager-700 text-white">
                    Contact Support
                  </Button>
                </div>
              </div>
              <div className="hidden md:block relative">
                <img
                  src="https://images.unsplash.com/photo-1581263518723-5b0c5909daec?q=80&w=600&auto=format&fit=crop"
                  alt="Customer Support"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Mobile App CTA */}
      <section className="py-16 bg-gradient-to-br from-voyager-600 to-voyager-800 text-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-semibold mb-4">Download Our Mobile App</h2>
            <p className="mb-6">
              Book tickets, track your bus, and manage your journeys on the go with our easy-to-use mobile app.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button variant="outline" className="border-white text-white hover:bg-white/10">
                Download on App Store
              </Button>
              <Button variant="outline" className="border-white text-white hover:bg-white/10">
                Get it on Google Play
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
