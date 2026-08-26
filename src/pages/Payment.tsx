import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { ArrowLeft, CreditCard, Wallet, IndianRupee, Shield, Loader2 } from 'lucide-react';
import { format } from 'date-fns';
import { useBooking } from '@/context/BookingContext';
import { toast } from 'sonner';

const PaymentMethods = [
  {
    id: 'credit-card',
    name: 'Credit/Debit Card',
    icon: <CreditCard className="h-5 w-5 text-voyager-600" />,
    description: 'Pay with Visa, Mastercard or RuPay',
  },
  {
    id: 'upi',
    name: 'UPI Payment',
    icon: <Wallet className="h-5 w-5 text-voyager-600" />,
    description: 'Pay with Google Pay, PhonePe, Paytm',
  },
  {
    id: 'net-banking',
    name: 'Net Banking',
    icon: <IndianRupee className="h-5 w-5 text-voyager-600" />,
    description: 'Pay with any bank account',
  },
];

const Payment = () => {
  const [paymentMethod, setPaymentMethod] = useState('credit-card');
  const [cardNumber, setCardNumber] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [errors, setErrors] = useState<{[key: string]: string}>({});
  const [processingPayment, setProcessingPayment] = useState(false);
  
  const navigate = useNavigate();
  const { bookingDetails, confirmBooking } = useBooking();

  useEffect(() => {
    if (bookingDetails.passengers.length === 0 || !bookingDetails.selectedBus) {
      navigate('/passenger-details');
    }
  }, [bookingDetails, navigate]);

  const handleBack = () => {
    navigate('/passenger-details');
  };

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};
    let isValid = true;

    if (paymentMethod === 'credit-card') {
      if (!cardNumber.trim()) {
        newErrors.cardNumber = 'Card number is required';
        isValid = false;
      } else if (!/^\d{16}$/.test(cardNumber.replace(/\s/g, ''))) {
        newErrors.cardNumber = 'Enter a valid 16-digit card number';
        isValid = false;
      }

      if (!cardHolder.trim()) {
        newErrors.cardHolder = 'Cardholder name is required';
        isValid = false;
      }

      if (!expiryDate.trim()) {
        newErrors.expiryDate = 'Expiry date is required';
        isValid = false;
      } else if (!/^\d{2}\/\d{2}$/.test(expiryDate)) {
        newErrors.expiryDate = 'Enter date in MM/YY format';
        isValid = false;
      }

      if (!cvv.trim()) {
        newErrors.cvv = 'CVV is required';
        isValid = false;
      } else if (!/^\d{3,4}$/.test(cvv)) {
        newErrors.cvv = 'Enter a valid CVV';
        isValid = false;
      }
    }

    setErrors(newErrors);
    return isValid;
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length) {
      return parts.join(' ');
    } else {
      return value;
    }
  };

  const formatExpiryDate = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length > 2) {
      return `${v.substring(0, 2)}/${v.substring(2, 4)}`;
    }
    return v;
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formattedValue = formatCardNumber(e.target.value);
    setCardNumber(formattedValue);
  };

  const handleExpiryDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formattedValue = formatExpiryDate(e.target.value);
    setExpiryDate(formattedValue);
  };

  const handlePayment = async () => {
    if (!validateForm()) {
      return;
    }

    try {
      setProcessingPayment(true);
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Process booking confirmation
      const bookingId = await confirmBooking();
      
      // Navigate to confirmation page
      navigate('/confirmation');
      
      toast.success('Payment successful!', {
        description: `Your booking (${bookingId}) has been confirmed.`
      });
    } catch (error) {
      toast.error('Payment failed. Please try again.');
    } finally {
      setProcessingPayment(false);
    }
  };

  const { fromLocation, toLocation, date, selectedBus, selectedSeats, totalAmount } = bookingDetails;

  if (!selectedBus || !fromLocation || !toLocation || !date) {
    return null;
  }

  return (
    <div className="container-custom py-8">
      <Button
        variant="ghost"
        onClick={handleBack}
        className="mb-6 text-voyager-600 hover:text-voyager-700 hover:bg-voyager-50 -ml-2"
        disabled={processingPayment}
      >
        <ArrowLeft size={16} className="mr-2" />
        Back to Passenger Details
      </Button>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <Card className="p-6 mb-6">
            <h2 className="text-xl font-semibold mb-6">Payment Method</h2>
            
            <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-4">
              {PaymentMethods.map((method) => (
                <div key={method.id} className={`flex items-center space-x-3 border rounded-lg p-4 ${paymentMethod === method.id ? 'border-voyager-500 bg-voyager-50' : 'border-gray-200'}`}>
                  <RadioGroupItem value={method.id} id={method.id} disabled={processingPayment} />
                  <Label
                    htmlFor={method.id}
                    className="flex flex-1 items-center cursor-pointer"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="h-10 w-10 rounded-full bg-voyager-100 flex items-center justify-center">
                        {method.icon}
                      </div>
                      <div>
                        <p className="font-medium">{method.name}</p>
                        <p className="text-sm text-gray-500">{method.description}</p>
                      </div>
                    </div>
                  </Label>
                </div>
              ))}
            </RadioGroup>
            
            {paymentMethod === 'credit-card' && (
              <div className="mt-6 space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="card-number">Card Number</Label>
                  <Input
                    id="card-number"
                    placeholder="1234 5678 9012 3456"
                    value={cardNumber}
                    onChange={handleCardNumberChange}
                    maxLength={19}
                    className={errors.cardNumber ? 'border-red-300' : ''}
                    disabled={processingPayment}
                  />
                  {errors.cardNumber && (
                    <p className="text-sm text-red-500">{errors.cardNumber}</p>
                  )}
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="card-holder">Cardholder Name</Label>
                  <Input
                    id="card-holder"
                    placeholder="John Doe"
                    value={cardHolder}
                    onChange={(e) => setCardHolder(e.target.value)}
                    className={errors.cardHolder ? 'border-red-300' : ''}
                    disabled={processingPayment}
                  />
                  {errors.cardHolder && (
                    <p className="text-sm text-red-500">{errors.cardHolder}</p>
                  )}
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="expiry-date">Expiry Date</Label>
                    <Input
                      id="expiry-date"
                      placeholder="MM/YY"
                      value={expiryDate}
                      onChange={handleExpiryDateChange}
                      maxLength={5}
                      className={errors.expiryDate ? 'border-red-300' : ''}
                      disabled={processingPayment}
                    />
                    {errors.expiryDate && (
                      <p className="text-sm text-red-500">{errors.expiryDate}</p>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="cvv">CVV</Label>
                    <Input
                      id="cvv"
                      placeholder="123"
                      value={cvv}
                      onChange={(e) => setCvv(e.target.value)}
                      maxLength={4}
                      className={errors.cvv ? 'border-red-300' : ''}
                      disabled={processingPayment}
                    />
                    {errors.cvv && (
                      <p className="text-sm text-red-500">{errors.cvv}</p>
                    )}
                  </div>
                </div>
              </div>
            )}
            
            {paymentMethod === 'upi' && (
              <div className="mt-6 p-6 bg-gray-50 rounded-lg text-center">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/e/e1/UPI-Logo-vector.svg" 
                  alt="UPI" 
                  className="h-16 mx-auto mb-4" 
                />
                <p className="text-gray-600 mb-4">Scan the QR code or enter your UPI ID to pay</p>
                <div className="w-48 h-48 bg-white p-4 mx-auto mb-4 rounded-lg shadow-sm">
                  <div className="w-full h-full bg-gray-200 animate-pulse-soft"></div>
                </div>
                <div className="max-w-xs mx-auto">
                  <Label htmlFor="upi-id">UPI ID</Label>
                  <Input
                    id="upi-id"
                    placeholder="yourname@upi"
                    className="mt-2 mb-4"
                    disabled={processingPayment}
                  />
                </div>
              </div>
            )}
            
            {paymentMethod === 'net-banking' && (
              <div className="mt-6 space-y-4">
                <p className="text-gray-600 mb-2">Select your bank</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {['SBI', 'HDFC', 'ICICI', 'Axis', 'PNB', 'Others'].map((bank) => (
                    <div key={bank} className="border border-gray-200 rounded-lg p-4 text-center hover:border-voyager-500 hover:bg-voyager-50 cursor-pointer transition-colors">
                      <p className="font-medium">{bank} Bank</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            <div className="mt-8 flex items-center justify-center text-sm text-gray-500">
              <Shield className="h-4 w-4 mr-2" />
              <span>Your payment information is secure and encrypted</span>
            </div>
          </Card>
        </div>
        
        <div className="md:col-span-1">
          <Card className="p-6 sticky top-24">
            <h3 className="text-lg font-semibold mb-4">Booking Summary</h3>
            
            <div className="space-y-4 mb-6">
              <div className="pb-4 border-b border-gray-100">
                <p className="text-sm text-gray-500 mb-1">Bus</p>
                <p className="font-medium">{selectedBus.name} ({selectedBus.type})</p>
                <p className="text-sm text-gray-500 mt-1">{selectedBus.operatorName}</p>
              </div>
              
              <div className="pb-4 border-b border-gray-100">
                <p className="text-sm text-gray-500 mb-1">Journey</p>
                <p className="font-medium">{fromLocation.name} to {toLocation.name}</p>
                <p className="text-sm mt-1">{format(date, 'EEEE, d MMMM yyyy')}</p>
                <p className="text-sm">{selectedBus.startTime} - {selectedBus.endTime}</p>
              </div>
              
              <div className="pb-4 border-b border-gray-100">
                <p className="text-sm text-gray-500 mb-1">Passengers</p>
                <p className="font-medium">{selectedSeats.length} Passenger(s)</p>
                <div className="flex flex-wrap gap-2 mt-1">
                  {selectedSeats.map(seat => (
                    <div key={seat.id} className="px-2 py-1 bg-voyager-100 text-voyager-700 rounded text-xs">
                      Seat {seat.number}
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <div className="flex justify-between mb-1">
                  <p className="text-sm">Ticket Amount</p>
                  <p className="text-sm">₹{totalAmount}</p>
                </div>
                <div className="flex justify-between mb-1">
                  <p className="text-sm">Service Fee</p>
                  <p className="text-sm">₹{Math.floor(totalAmount * 0.05)}</p>
                </div>
                <div className="flex justify-between mb-1">
                  <p className="text-sm">GST (5%)</p>
                  <p className="text-sm">₹{Math.floor(totalAmount * 0.05)}</p>
                </div>
                <div className="flex justify-between font-medium pt-2 border-t border-gray-100 mt-2">
                  <p>Total Amount</p>
                  <p className="text-voyager-700">₹{totalAmount + Math.floor(totalAmount * 0.05) + Math.floor(totalAmount * 0.05)}</p>
                </div>
              </div>
            </div>
            
            <Button
              onClick={handlePayment}
              className="w-full bg-voyager-600 hover:bg-voyager-700 text-white"
              disabled={processingPayment}
            >
              {processingPayment ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : (
                `Pay ₹${totalAmount + Math.floor(totalAmount * 0.05) + Math.floor(totalAmount * 0.05)}`
              )}
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Payment;
