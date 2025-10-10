import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const RegistrationForm = () => {
  const navigate = useNavigate();
  
  const [currentStep, setCurrentStep] = useState('registration');
  const [formData, setFormData] = useState({
    mobile: '',
    email: '',
    acceptTerms: false,
    otp: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const otpRefs = useRef([]);

  // Validation functions
  const validateMobile = (value) => {
    if (!value) return '';
    const mobileRegex = /^\d{10}$/;
    if (!mobileRegex.test(value)) return 'Mobile number must be 10 digits';
    return '';
  };

  const validateEmail = (value) => {
    if (!value) return '';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) return 'Please enter a valid email address';
    return '';
  };

  const validateTerms = (value) => {
    if (!value) return 'You must accept the terms and conditions';
    return '';
  };

  const validateOtp = (value) => {
    const otpRegex = /^\d{4}$/;
    if (!otpRegex.test(value)) return 'OTP must be exactly 4 digits';
    return '';
  };

  // Input change handlers
  const handleInputChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    
    let error = '';
    if (name === 'mobile') error = validateMobile(value);
    else if (name === 'email') error = validateEmail(value);
    else if (name === 'acceptTerms') error = validateTerms(value);
    else if (name === 'otp') error = validateOtp(value);
    
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  // OTP handlers
  const handleOtpChange = (index, value) => {
    if (!/^\d?$/.test(value)) return;

    const newOtp = formData.otp.split('');
    newOtp[index] = value;
    const updatedOtp = newOtp.join('');
    
    handleInputChange('otp', updatedOtp);

    if (value && index < 3) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace') {
      if (!formData.otp[index] && index > 0) {
        otpRefs.current[index - 1]?.focus();
      }
    }
  };

  // Step handlers
  const handleRegistrationSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const mobileError = validateMobile(formData.mobile);
    const emailError = validateEmail(formData.email);
    const termsError = validateTerms(formData.acceptTerms);
    
    if (mobileError || emailError || termsError || (!formData.mobile && !formData.email)) {
      setErrors({
        mobile: mobileError,
        email: emailError,
        acceptTerms: termsError
      });
      setIsSubmitting(false);
      return;
    }

    // Simulate API call to send OTP - REDUCED TIME
    await new Promise(resolve => setTimeout(resolve, 500));
    setCurrentStep('otp');
    setIsSubmitting(false);
  };

  const handleOtpSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const otpError = validateOtp(formData.otp);
    if (otpError) {
      setErrors({ otp: otpError });
      setIsSubmitting(false);
      return;
    }

    // Simulate OTP verification - REDUCED TIME
    await new Promise(resolve => setTimeout(resolve, 500));
    setIsSubmitting(false);
    navigate('/profilesetup');
  };

  const handleSignIn = () => {
    navigate('/login');
  };

  // Initialize OTP refs
  useEffect(() => {
    if (currentStep === 'otp') {
      otpRefs.current = otpRefs.current.slice(0, 4);
      // Auto-focus first OTP input
      setTimeout(() => otpRefs.current[0]?.focus(), 100);
    }
  }, [currentStep]);

  // Render OTP inputs
  const renderOtpInputs = () => {
    return (
      <div className="space-y-4">
        <label className="block text-sm font-medium text-gray-700 text-center">
          Enter 4-digit OTP
        </label>
        <div className="flex space-x-3 justify-center">
          {[...Array(4)].map((_, index) => (
            <input
              key={index}
              id={`otp-${index}`}
              ref={el => otpRefs.current[index] = el}
              type="text"
              inputMode="numeric"
              maxLength="1"
              value={formData.otp[index] || ''}
              onChange={(e) => handleOtpChange(index, e.target.value)}
              onKeyDown={(e) => handleOtpKeyDown(index, e)}
              className="w-14 h-14 text-center text-xl font-bold text-black border-2 border-gray-300 rounded-lg focus:outline-none focus:border-gray-400 transition-colors duration-200"
            />
          ))}
        </div>
        {errors.otp && (
          <p className="text-sm text-red-600 flex items-center justify-center">
            <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            {errors.otp}
          </p>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            {currentStep === 'registration' ? 'Create Account' : 'Verify OTP'}
          </h1>
          <p className="text-gray-600">
            {currentStep === 'registration' 
              ? 'Enter your mobile number or email to get started' 
              : 'Enter the 4-digit code sent to your contact'
            }
          </p>
        </div>

        <form onSubmit={
          currentStep === 'registration' ? handleRegistrationSubmit : handleOtpSubmit
        } className="space-y-6">
          
          {/* Registration Step */}
          {currentStep === 'registration' && (
            <>
              <div>
                <label htmlFor="mobile" className="block text-sm font-medium text-gray-700 mb-2">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  id="mobile"
                  value={formData.mobile}
                  onChange={(e) => handleInputChange('mobile', e.target.value)}
                  placeholder="Enter 10-digit mobile number"
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-colors duration-200 ${
                    errors.mobile 
                      ? 'border-red-300 focus:ring-red-500' 
                      : 'border-gray-300 focus:ring-blue-500'
                  }`}
                />
                {errors.mobile && (
                  <p className="mt-2 text-sm text-red-600 flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {errors.mobile}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="Enter your email address"
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-colors duration-200 ${
                    errors.email 
                      ? 'border-red-300 focus:ring-red-500' 
                      : 'border-gray-300 focus:ring-blue-500'
                  }`}
                />
                {errors.email && (
                  <p className="mt-2 text-sm text-red-600 flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <div className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    id="acceptTerms"
                    checked={formData.acceptTerms}
                    onChange={(e) => handleInputChange('acceptTerms', e.target.checked)}
                    className="mt-1 w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <label htmlFor="acceptTerms" className="text-sm text-gray-700">
                    I agree to the Terms & Conditions
                  </label>
                </div>
                {errors.acceptTerms && (
                  <p className="mt-2 text-sm text-red-600 flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {errors.acceptTerms}
                  </p>
                )}
              </div>
            </>
          )}

          {/* OTP Step */}
          {currentStep === 'otp' && renderOtpInputs()}

          {/* Action Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full py-3 px-4 rounded-lg font-semibold text-white transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 bg-green-600 hover:bg-green-700 focus:ring-green-500 ${
              isSubmitting ? 'cursor-not-allowed opacity-70' : 'cursor-pointer'
            }`}
          >
            {isSubmitting ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Processing...
              </span>
            ) : (
              currentStep === 'registration' ? 'Send OTP' : 'Verify OTP'
            )}
          </button>
        </form>

        {/* Additional Info */}
        {currentStep === 'registration' && (
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Already have an account?{' '}
              <button 
                onClick={handleSignIn}
                className="text-blue-600 hover:text-blue-500 font-medium focus:outline-none focus:underline"
              >
                Sign In
              </button>
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RegistrationForm;