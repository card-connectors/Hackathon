import React, { useState, useRef, useEffect } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';

const Login = () => {
  const [currentStep, setCurrentStep] = useState('phone'); // 'phone' or 'otp'
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState(['', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const otpRefs = useRef([]);
  const Navigate = useNavigate();

  // SVG Icons
  const PhoneIcon = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  );

  // Handle Get OTP
  const handleGetOTP = (e) => {
    e.preventDefault();
    if (phoneNumber.length === 10) {
      setIsLoading(true);
      setTimeout(() => {
        setCurrentStep('otp');
        setIsLoading(false);
      }, 500);
    }
  };

  // Handle OTP input change
  const handleOtpChange = (index, value) => {
    if (value.length <= 1 && /^\d*$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);
      if (value && index < 3) otpRefs.current[index + 1].focus();
    }
  };

  // Handle backspace
  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs.current[index - 1].focus();
    }
  };

  // Handle paste
  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 4);
    if (/^\d+$/.test(pastedData)) {
      const newOtp = [...otp];
      pastedData.split('').forEach((char, index) => {
        if (index < 4) newOtp[index] = char;
      });
      setOtp(newOtp);
      otpRefs.current[Math.min(pastedData.length, 3)].focus();
    }
  };

  // Focus first OTP input when OTP view loads
  useEffect(() => {
    if (currentStep === 'otp' && otpRefs.current[0]) {
      otpRefs.current[0].focus();
    }
  }, [currentStep]);

  // Handle Login
  const handleLogin = (e) => {
    e.preventDefault();
    const enteredOtp = otp.join('');

    if (enteredOtp.length === 4) {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        resetToPhone(); // reset to phone input after OTP verification
       Navigate("/")
      }, 500);
    } 
  };

  // Reset to phone view
  const resetToPhone = () => {
    setPhoneNumber('');
    setOtp(['', '', '', '']);
    setCurrentStep('phone');
  };

  // Phone Input Step
  const renderPhoneStep = () => (
    <div className="bg-white rounded-xl shadow-sm p-8 w-full max-w-md border border-gray-200">
      <div className="flex flex-col items-center mb-8">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
          <PhoneIcon />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Welcome Back</h2>
        <p className="text-gray-600 mt-2">Enter your phone number to continue</p>
      </div>

      <form onSubmit={handleGetOTP}>
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <span className="text-gray-500">+91</span>
            </div>
            <input
              type="tel"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
              className="block w-full pl-12 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              placeholder="Enter 10-digit number"
              maxLength={10}
              required
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          {isLoading ? (
            <div className="flex items-center justify-center">
              <div className="w-5 h-5 border-t-2 border-white border-solid rounded-full animate-spin mr-2"></div>
              Sending OTP...
            </div>
          ) : (
            'Get OTP'
          )}
        </button>
      </form>
      <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Don't have an account?{' '}
              <button 
                onClick={()=>(Navigate("/register"))}
                className="text-blue-600 hover:text-blue-500 font-medium focus:outline-none focus:underline"
              >
                Sign Up
              </button>
            </p>
          </div>
    </div>
  );

  // OTP Step
  const renderOTPStep = () => (
    <div className="bg-white rounded-xl shadow-sm p-8 w-full max-w-md border border-gray-200">
      <div className="flex flex-col items-center mb-8">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
          <PhoneIcon />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Enter OTP</h2>
        <p className="text-gray-600 mt-2">
          Code sent to <span className="font-semibold">+91 {phoneNumber}</span>
        </p>
      </div>

      <form onSubmit={handleLogin}>
        <div className="mb-8">
          <label className="block text-sm font-medium text-gray-700 mb-4 text-center">
            Enter 4-digit verification code
          </label>
          <div className="flex justify-center space-x-2">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (otpRefs.current[index] = el)}
                type="text"
                value={digit}
                onChange={(e) => handleOtpChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={handlePaste}
                className="w-12 h-12 text-center text-lg font-semibold border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-colors"
                maxLength={1}
                required
              />
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 mb-4"
        >
          {isLoading ? (
            <div className="flex items-center justify-center">
              <div className="w-5 h-5 border-t-2 border-white border-solid rounded-full animate-spin mr-2"></div>
              Verifying...
            </div>
          ) : (
            'Login'
          )}
        </button>

       
      </form>
    </div>
  );

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      {currentStep === 'phone' && renderPhoneStep()}
      {currentStep === 'otp' && renderOTPStep()}
    </div>
  );
};

export default Login;
