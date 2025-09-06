import React, { useState, useEffect } from 'react';
import { Phone, Check, CreditCard, User, Mail, Lock, MapPin, Globe } from 'lucide-react';

// Mock data
const mockCountries = {
  'USA': {
    flag: '🇺🇸',
    numbers: [
      '+1 (555) 123-4567',
      '+1 (555) 234-5678',
      '+1 (555) 345-6789',
      '+1 (555) 456-7890',
      '+1 (555) 567-8901',
      '+1 (555) 678-9012',
      '+1 (555) 789-0123',
      '+1 (555) 890-1234'
    ]
  },
  'Canada': {
    flag: '🇨🇦',
    numbers: [
      '+1 (416) 123-4567',
      '+1 (416) 234-5678',
      '+1 (416) 345-6789',
      '+1 (416) 456-7890',
      '+1 (416) 567-8901',
      '+1 (416) 678-9012',
      '+1 (416) 789-0123'
    ]
  },
  'Australia': {
    flag: '🇦🇺',
    numbers: [
      '+61 2 1234 5678',
      '+61 2 2345 6789',
      '+61 2 3456 7890',
      '+61 2 4567 8901',
      '+61 2 5678 9012',
      '+61 2 6789 0123',
      '+61 2 7890 1234',
      '+61 2 8901 2345'
    ]
  },
  'Netherlands': {
    flag: '🇳🇱',
    numbers: [
      '+31 20 123 4567',
      '+31 20 234 5678',
      '+31 20 345 6789',
      '+31 20 456 7890',
      '+31 20 567 8901',
      '+31 20 678 9012',
      '+31 20 789 0123'
    ]
  },
  'United Kingdom': {
    flag: '🇬🇧',
    numbers: [
      '+44 20 1234 5678',
      '+44 20 2345 6789',
      '+44 20 3456 7890',
      '+44 20 4567 8901',
      '+44 20 5678 9012',
      '+44 20 6789 0123',
      '+44 20 7890 1234'
    ]
  }
};

const mockPlans = [
  {
    id: 'basic',
    name: 'Basic',
    price: 5,
    features: [
      'Unlimited incoming calls',
      'Basic SMS support',
      'Call forwarding',
      'Voicemail',
      '24/7 Support'
    ],
    popular: false
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 10,
    features: [
      'Unlimited incoming & outgoing calls',
      'Advanced SMS & MMS support',
      'Call forwarding & recording',
      'Enhanced voicemail',
      'Priority support',
      'Custom greetings',
      'Call analytics'
    ],
    popular: true
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 20,
    features: [
      'Everything in Premium',
      'Multiple number management',
      'Team collaboration features',
      'Advanced analytics',
      'API access',
      'Dedicated account manager',
      'SLA guarantee'
    ],
    popular: false
  }
];

const CooeeSignupFlow = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedCountry, setSelectedCountry] = useState('');
  const [selectedNumber, setSelectedNumber] = useState('');
  const [selectedPlan, setSelectedPlan] = useState('');
  const [userDetails, setUserDetails] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    address: ''
  });
  const [paymentDetails, setPaymentDetails] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardName: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // Simulate API calls
  const simulateApiCall = (duration = 1500) => {
    setIsLoading(true);
    return new Promise(resolve => {
      setTimeout(() => {
        setIsLoading(false);
        resolve();
      }, duration);
    });
  };

  const nextStep = async () => {
    await simulateApiCall();
    setCurrentStep(prev => prev + 1);
  };

  const prevStep = () => {
    setCurrentStep(prev => prev - 1);
  };

  const handleUserDetailsChange = (field, value) => {
    setUserDetails(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handlePaymentDetailsChange = (field, value) => {
    setPaymentDetails(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Step 1: Country and Number Selection
  const CountryNumberSelection = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <Globe className="mx-auto h-16 w-16 text-blue-500 mb-4" />
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Choose Your Virtual Number
        </h2>
        <p className="text-gray-600 dark:text-gray-300">
          Select a country and pick your preferred virtual phone number
        </p>
      </div>

      {/* Country Selection */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Select Country
        </label>
        <select
          value={selectedCountry}
          onChange={(e) => {
            setSelectedCountry(e.target.value);
            setSelectedNumber('');
          }}
          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
        >
          <option value="">Choose a country...</option>
          {Object.keys(mockCountries).map(country => (
            <option key={country} value={country}>
              {mockCountries[country].flag} {country}
            </option>
          ))}
        </select>
      </div>

      {/* Number Selection */}
      {selectedCountry && (
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Available Numbers
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {mockCountries[selectedCountry].numbers.map((number, index) => (
              <button
                key={index}
                onClick={() => setSelectedNumber(number)}
                className={`p-4 border-2 rounded-lg text-left transition-all ${
                  selectedNumber === number
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                    : 'border-gray-200 dark:border-gray-600 hover:border-blue-300 dark:hover:border-blue-400'
                } dark:bg-gray-700`}
              >
                <div className="flex items-center">
                  <Phone className="h-4 w-4 text-blue-500 mr-2" />
                  <span className="font-mono text-sm dark:text-white">{number}</span>
                  {selectedNumber === number && (
                    <Check className="h-4 w-4 text-blue-500 ml-auto" />
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="pt-6">
        <button
          onClick={nextStep}
          disabled={!selectedNumber || isLoading}
          className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? 'Loading...' : 'Continue to Plans'}
        </button>
      </div>
    </div>
  );

  // Step 2: Plan Selection
  const PlanSelection = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Choose Your Plan
        </h2>
        <p className="text-gray-600 dark:text-gray-300">
          Select the plan that best fits your needs
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {mockPlans.map(plan => (
          <div
            key={plan.id}
            className={`relative border-2 rounded-xl p-6 cursor-pointer transition-all ${
              selectedPlan === plan.id
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                : 'border-gray-200 dark:border-gray-600 hover:border-blue-300'
            } ${plan.popular ? 'ring-2 ring-blue-500' : ''} dark:bg-gray-700`}
            onClick={() => setSelectedPlan(plan.id)}
          >
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                  Most Popular
                </span>
              </div>
            )}

            <div className="text-center mb-4">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">{plan.name}</h3>
              <div className="mt-2">
                <span className="text-3xl font-bold text-blue-600">${plan.price}</span>
                <span className="text-gray-500 dark:text-gray-400">/month</span>
              </div>
            </div>

            <ul className="space-y-2 mb-6">
              {plan.features.map((feature, index) => (
                <li key={index} className="flex items-start">
                  <Check className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">{feature}</span>
                </li>
              ))}
            </ul>

            {selectedPlan === plan.id && (
              <div className="absolute top-4 right-4">
                <Check className="h-6 w-6 text-blue-500" />
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="flex space-x-4 pt-6">
        <button
          onClick={prevStep}
          className="flex-1 bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300 py-3 px-4 rounded-lg font-semibold hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors"
        >
          Back
        </button>
        <button
          onClick={nextStep}
          disabled={!selectedPlan || isLoading}
          className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? 'Loading...' : 'Continue to Registration'}
        </button>
      </div>
    </div>
  );

  // Step 3: User Registration
  const UserRegistration = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <User className="mx-auto h-16 w-16 text-blue-500 mb-4" />
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Create Your Account
        </h2>
        <p className="text-gray-600 dark:text-gray-300">
          Please provide your details to complete registration
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            First Name
          </label>
          <input
            type="text"
            value={userDetails.firstName}
            onChange={(e) => handleUserDetailsChange('firstName', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
            placeholder="Enter your first name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Last Name
          </label>
          <input
            type="text"
            value={userDetails.lastName}
            onChange={(e) => handleUserDetailsChange('lastName', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
            placeholder="Enter your last name"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          <Mail className="inline h-4 w-4 mr-1" />
          Email Address
        </label>
        <input
          type="email"
          value={userDetails.email}
          onChange={(e) => handleUserDetailsChange('email', e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
          placeholder="Enter your email address"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          <Lock className="inline h-4 w-4 mr-1" />
          Password
        </label>
        <input
          type="password"
          value={userDetails.password}
          onChange={(e) => handleUserDetailsChange('password', e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
          placeholder="Create a secure password"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Confirm Password
        </label>
        <input
          type="password"
          value={userDetails.confirmPassword}
          onChange={(e) => handleUserDetailsChange('confirmPassword', e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
          placeholder="Confirm your password"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          <MapPin className="inline h-4 w-4 mr-1" />
          Address (for verification)
        </label>
        <textarea
          value={userDetails.address}
          onChange={(e) => handleUserDetailsChange('address', e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
          placeholder="Enter your address"
          rows="3"
        />
      </div>

      <div className="flex space-x-4 pt-6">
        <button
          onClick={prevStep}
          className="flex-1 bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300 py-3 px-4 rounded-lg font-semibold hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors"
        >
          Back
        </button>
        <button
          onClick={nextStep}
          disabled={!userDetails.firstName || !userDetails.lastName || !userDetails.email || !userDetails.password || userDetails.password !== userDetails.confirmPassword || isLoading}
          className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? 'Loading...' : 'Continue to Payment'}
        </button>
      </div>
    </div>
  );

  // Step 4: Payment
  const Payment = () => {
    const selectedPlanDetails = mockPlans.find(plan => plan.id === selectedPlan);
    
    return (
      <div className="space-y-6">
        <div className="text-center mb-8">
          <CreditCard className="mx-auto h-16 w-16 text-blue-500 mb-4" />
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Payment Details
          </h2>
          <p className="text-gray-600 dark:text-gray-300">
            Complete your purchase to activate your virtual number
          </p>
        </div>

        {/* Order Summary */}
        <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg mb-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Order Summary</h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-300">Number:</span>
              <span className="font-mono text-sm dark:text-white">{selectedNumber}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-300">Plan:</span>
              <span className="dark:text-white">{selectedPlanDetails?.name}</span>
            </div>
            <div className="flex justify-between text-lg font-semibold pt-2 border-t border-gray-200 dark:border-gray-600">
              <span className="text-gray-900 dark:text-white">Total (monthly):</span>
              <span className="text-blue-600">${selectedPlanDetails?.price}</span>
            </div>
          </div>
        </div>

        {/* Payment Form */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Card Number
            </label>
            <input
              type="text"
              value={paymentDetails.cardNumber}
              onChange={(e) => handlePaymentDetailsChange('cardNumber', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              placeholder="1234 5678 9012 3456"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Expiry Date
              </label>
              <input
                type="text"
                value={paymentDetails.expiryDate}
                onChange={(e) => handlePaymentDetailsChange('expiryDate', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                placeholder="MM/YY"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                CVV
              </label>
              <input
                type="text"
                value={paymentDetails.cvv}
                onChange={(e) => handlePaymentDetailsChange('cvv', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                placeholder="123"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Cardholder Name
            </label>
            <input
              type="text"
              value={paymentDetails.cardName}
              onChange={(e) => handlePaymentDetailsChange('cardName', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              placeholder="Name on card"
            />
          </div>
        </div>

        <div className="flex space-x-4 pt-6">
          <button
            onClick={prevStep}
            className="flex-1 bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300 py-3 px-4 rounded-lg font-semibold hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors"
          >
            Back
          </button>
          <button
            onClick={nextStep}
            disabled={!paymentDetails.cardNumber || !paymentDetails.expiryDate || !paymentDetails.cvv || !paymentDetails.cardName || isLoading}
            className="flex-1 bg-green-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isLoading ? 'Processing...' : `Pay $${selectedPlanDetails?.price}/month`}
          </button>
        </div>
      </div>
    );
  };

  // Step 5: Confirmation
  const Confirmation = () => {
    const selectedPlanDetails = mockPlans.find(plan => plan.id === selectedPlan);
    
    return (
      <div className="text-center space-y-6">
        <div className="mx-auto w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mb-6">
          <Check className="h-8 w-8 text-green-500" />
        </div>
        
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Welcome to Cooee! 🎉
        </h2>
        <p className="text-gray-600 dark:text-gray-300 text-lg">
          Your virtual number is now active and ready to use
        </p>

        <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg max-w-md mx-auto">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Your Details
          </h3>
          <div className="space-y-2 text-left">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-300">Name:</span>
              <span className="font-semibold dark:text-white">{userDetails.firstName} {userDetails.lastName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-300">Email:</span>
              <span className="font-semibold dark:text-white">{userDetails.email}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-300">Number:</span>
              <span className="font-mono font-semibold text-blue-600">{selectedNumber}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-300">Plan:</span>
              <span className="font-semibold dark:text-white">{selectedPlanDetails?.name} (${selectedPlanDetails?.price}/month)</span>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <p className="text-gray-600 dark:text-gray-300">
            A confirmation email has been sent to <strong>{userDetails.email}</strong>
          </p>
          <p className="text-gray-600 dark:text-gray-300">
            You can now start using your virtual number for calls and SMS.
          </p>
        </div>

        <button
          onClick={() => {
            setCurrentStep(1);
            setSelectedCountry('');
            setSelectedNumber('');
            setSelectedPlan('');
            setUserDetails({
              email: '',
              password: '',
              confirmPassword: '',
              firstName: '',
              lastName: '',
              address: ''
            });
            setPaymentDetails({
              cardNumber: '',
              expiryDate: '',
              cvv: '',
              cardName: ''
            });
          }}
          className="bg-blue-600 text-white py-3 px-8 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          Start Another Registration
        </button>
      </div>
    );
  };

  const renderStep = () => {
    switch(currentStep) {
      case 1: return <CountryNumberSelection />;
      case 2: return <PlanSelection />;
      case 3: return <UserRegistration />;
      case 4: return <Payment />;
      case 5: return <Confirmation />;
      default: return <CountryNumberSelection />;
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-200 ${darkMode ? 'dark bg-gray-900' : 'bg-gradient-to-br from-blue-50 to-indigo-100'}`}>
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <Phone className="h-8 w-8 text-blue-600" />
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Cooee</h1>
            </div>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
          </div>
        </div>
      </header>

      {/* Progress Bar */}
      {currentStep < 5 && (
        <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
          <div className="max-w-6xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between mb-2">
              {['Country & Number', 'Plan Selection', 'Registration', 'Payment'].map((step, index) => (
                <span
                  key={index}
                  className={`text-sm font-medium ${
                    index + 1 <= currentStep 
                      ? 'text-blue-600' 
                      : 'text-gray-400 dark:text-gray-500'
                  }`}
                >
                  {step}
                </span>
              ))}
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(currentStep / 4) * 100}%` }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
          {renderStep()}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-12">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="text-center text-gray-600 dark:text-gray-400">
            <p>&copy; 2025 Cooee. Virtual phone numbers made simple.</p>
            <p className="text-sm mt-1">Secure • Reliable • Global Coverage</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default CooeeSignupFlow;