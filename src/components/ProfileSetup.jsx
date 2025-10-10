import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const ProfileSetup = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    profilePhoto: null,
    gender: '',
    city: '',
    location: { lat: null, lng: null },
    hasCreditCard: null, // Yes/No toggle
    cardBrand: '',
    cardIssuingBank: '',
    maxAmount: '5000', // Text input
    confirmed: false,
  });
  const [errors, setErrors] = useState({});
  const [profilePreview, setProfilePreview] = useState(null);
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const steps = [
    { number: 1, title: 'Personal Details' },
    { number: 2, title: 'Payment Preferences' },
    { number: 3, title: 'Review & Submit' },
  ];

  const cardBrands = ['Visa', 'Mastercard', 'Amex', 'Other'];
  const banks = ['HDFC Bank', 'ICICI Bank', 'State Bank of India', 'Axis Bank', 'Kotak Mahindra Bank', 'Other'];

  // Cleanup object URL
  useEffect(() => {
    return () => {
      if (profilePreview) URL.revokeObjectURL(profilePreview);
    };
  }, [profilePreview]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
  };

  const handleNestedChange = (parent, field, value) => {
    setFormData(prev => ({ ...prev, [parent]: { ...prev[parent], [field]: value } }));
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file && file.type.startsWith('image/')) {
      handleInputChange('profilePhoto', file);

      // Create preview
      const previewURL = URL.createObjectURL(file);
      setProfilePreview(previewURL);
    } else {
      setErrors(prev => ({ ...prev, profilePhoto: 'Please select an image file' }));
    }
  };

  const handleLocationClick = () => {
    if (!navigator.geolocation) {
      setErrors(prev => ({ ...prev, city: 'Geolocation not supported' }));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        handleNestedChange('location', 'lat', latitude);
        handleNestedChange('location', 'lng', longitude);

        // Mock city selection
        const mockCities = ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad'];
        const randomCity = mockCities[Math.floor(Math.random() * mockCities.length)];
        handleInputChange('city', randomCity);
      },
      () => setErrors(prev => ({ ...prev, city: 'Unable to retrieve location. Please enter manually.' }))
    );
  };

  const validateStep1 = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.gender) newErrors.gender = 'Please select a gender';
    if (!formData.city) newErrors.city = 'City is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors = {};
    if (formData.hasCreditCard) {
      if (!formData.cardBrand) newErrors.cardBrand = 'Card brand is required';
      if (!formData.cardIssuingBank) newErrors.cardIssuingBank = 'Issuing bank is required';
      const amount = parseInt(formData.maxAmount);
      if (isNaN(amount) || amount < 500 || amount > 50000) newErrors.maxAmount = 'Amount must be between ₹500 and ₹50,000';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (currentStep === 1 && validateStep1()) setCurrentStep(2);
    else if (currentStep === 2 && validateStep2()) setCurrentStep(3);
  };

  const handleBack = () => setCurrentStep(prev => Math.max(1, prev - 1));

  const handleSubmit = () => {
    if (formData.confirmed) {
      console.log('Form submitted:', formData);
      navigate("/");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">

        {/* Progress Bar */}
        <div className="mb-10">
          <div className="relative flex items-center justify-between">
            {steps.map((step, index) => (
              <React.Fragment key={step.number}>
                <div className="flex flex-col items-center z-10">
                  <div
                    className={`relative w-12 h-12 rounded-full flex items-center justify-center font-semibold transition-all duration-500
                      ${currentStep > step.number ? 'bg-indigo-600 text-white' : currentStep === step.number ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg scale-110' : 'bg-white text-gray-400 border-2 border-gray-300'}
                    `}
                  >
                    {currentStep > step.number ? (
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      step.number
                    )}
                  </div>
                  <span className={`text-sm font-medium mt-2 text-center transition-colors duration-500 ${currentStep >= step.number ? 'text-indigo-600' : 'text-gray-400'}`}>
                    {step.title}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div className="absolute top-5 left-1/2 w-full h-1 -translate-x-1/2 z-0">
                    <div className="w-full h-1 bg-gray-300 rounded-full">
                      <div
                        className="h-1 bg-indigo-600 rounded-full transition-all duration-500"
                        style={{ width: `${(currentStep - 1) / (steps.length - 1) * 100}%` }}
                      />
                    </div>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="bg-white rounded-3xl shadow-xl p-8 sm:p-10">

          {/* Step 1 */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-gray-900">Personal Details</h2>
              <p className="text-gray-500 mt-1">Tell us a little about yourself.</p>

              {/* Profile Photo */}
              <div className="flex items-center space-x-6 mt-4">
                <div className="w-24 h-24 rounded-full border-2 border-gray-400 flex items-center justify-center overflow-hidden bg-gray-50 shadow-sm hover:shadow-lg transition-shadow">
                  {profilePreview ? (
                    <img src={profilePreview} alt="Profile preview" className="w-full h-full object-cover" />
                  ) : (
                    <div className="text-gray-400 text-3xl">👤</div>
                  )}
                </div>
                <div>
                  <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="bg-indigo-600 text-white px-5 py-2 rounded-2xl hover:bg-indigo-700 transition-all shadow-md hover:shadow-lg"
                  >
                    Choose Photo
                  </button>
                  {errors.profilePhoto && <p className="text-red-500 text-sm mt-1">{errors.profilePhoto}</p>}
                </div>
              </div>

              {/* Full Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => handleInputChange('fullName', e.target.value)}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors ${errors.fullName ? 'border-red-500' : 'border-gray-300'}`}
                  placeholder="Enter your full name"
                />
                {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>}
              </div>

              {/* Gender */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Gender *</label>
                <div className="flex space-x-6">
                  {['Male', 'Female', 'Other'].map((option) => (
                    <label key={option} className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="radio"
                        name="gender"
                        checked={formData.gender === option}
                        onChange={() => handleInputChange('gender', option)}
                        className="w-4 h-4 text-indigo-600 focus:ring-indigo-500"
                      />
                      <span className="text-gray-700">{option}</span>
                    </label>
                  ))}
                </div>
                {errors.gender && <p className="text-red-500 text-sm mt-1">{errors.gender}</p>}
              </div>

              {/* City */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">City *</label>
                <div className="flex space-x-3">
                  <select
                    value={formData.city}
                    onChange={(e) => handleInputChange('city', e.target.value)}
                    className={`flex-1 px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors ${errors.city ? 'border-red-500' : 'border-gray-300'}`}
                  >
                    <option value="">Select your city</option>
                    <option value="Mumbai">Mumbai</option>
                    <option value="Delhi">Delhi</option>
                    <option value="Bangalore">Bangalore</option>
                    <option value="Chennai">Chennai</option>
                    <option value="Kolkata">Kolkata</option>
                    <option value="Hyderabad">Hyderabad</option>
                  </select>
                  <button
                    type="button"
                    onClick={handleLocationClick}
                    className="bg-green-600 text-white px-4 py-3 rounded-lg hover:bg-green-700 transition-colors whitespace-nowrap"
                  >
                    Enable Location
                  </button>
                </div>
                {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city}</p>}
                {formData.location.lat && (
                  <p className="text-green-600 text-sm mt-2">
                    Location detected: {formData.location.lat.toFixed(4)}, {formData.location.lng.toFixed(4)}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Step 2 */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-gray-900">Payment Preferences</h2>
              <p className="text-gray-500 text-lg mt-1">Set up your preferences.</p>

              {/* Yes/No toggle */}
              <div>
                <div className="mt-4">
                  <span className="text-gray-700 font-medium block mb-3">
                    Do you have a credit card?
                  </span>
                  <div className="flex space-x-4">
                    {['Yes', 'No'].map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => handleInputChange('hasCreditCard', option === 'Yes')}
                        className={`px-6 py-2 rounded-xl font-medium border transition-all duration-300 
          ${formData.hasCreditCard === (option === 'Yes')
                            ? 'bg-indigo-600 text-white border-indigo-600 shadow-md scale-105'
                            : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'
                          }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>


                {formData.hasCreditCard && (
                  <div className="space-y-6 pl-4 border-l-2 border-indigo-200 mt-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Card Brand *</label>
                      <select
                        value={formData.cardBrand}
                        onChange={(e) => handleInputChange('cardBrand', e.target.value)}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors ${errors.cardBrand ? 'border-red-500' : 'border-gray-300'}`}
                      >
                        <option value="">Select card brand</option>
                        {cardBrands.map(brand => <option key={brand} value={brand}>{brand}</option>)}
                      </select>
                      {errors.cardBrand && <p className="text-red-500 text-sm mt-1">{errors.cardBrand}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Card Issuing Bank *</label>
                      <select
                        value={formData.cardIssuingBank}
                        onChange={(e) => handleInputChange('cardIssuingBank', e.target.value)}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors ${errors.cardIssuingBank ? 'border-red-500' : 'border-gray-300'}`}
                      >
                        <option value="">Select issuing bank</option>
                        {banks.map(bank => <option key={bank} value={bank}>{bank}</option>)}
                      </select>
                      {errors.cardIssuingBank && <p className="text-red-500 text-sm mt-1">{errors.cardIssuingBank}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Max Amount per Request *</label>
                      <input
                        type="text"
                        value={formData.maxAmount}
                        onChange={(e) => handleInputChange('maxAmount', e.target.value)}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors ${errors.maxAmount ? 'border-red-500' : 'border-gray-300'}`}
                        placeholder="Enter amount in ₹"
                      />
                      {errors.maxAmount && <p className="text-red-500 text-sm mt-1">{errors.maxAmount}</p>}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Step 3 */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-gray-900">Review & Submit</h2>
              <p className="text-gray-500 mt-1">Check your details before submitting.</p>

              {/* Personal Summary */}
              <div className="bg-gray-50 rounded-xl p-6 shadow-sm">
                <h3 className="font-semibold text-gray-900 mb-4">Personal Details</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div><span className="text-gray-600">Full Name:</span><p className="font-medium">{formData.fullName || 'Not provided'}</p></div>
                  <div><span className="text-gray-600">Gender:</span><p className="font-medium">{formData.gender || 'Not provided'}</p></div>
                  <div><span className="text-gray-600">City:</span><p className="font-medium">{formData.city || 'Not provided'}</p></div>
                  <div><span className="text-gray-600">Location:</span><p className="font-medium">{formData.location.lat ? `${formData.location.lat.toFixed(4)}, ${formData.location.lng.toFixed(4)}` : 'Not provided'}</p></div>
                </div>
              </div>

              {/* Payment Summary */}
              <div className="bg-gray-50 rounded-xl p-6 shadow-sm">
                <h3 className="font-semibold text-gray-900 mb-4">Payment Preferences</h3>
                {formData.hasCreditCard ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div><span className="text-gray-600">Credit Card:</span><p className="font-medium">Yes</p></div>
                    <div><span className="text-gray-600">Card Brand:</span><p className="font-medium">{formData.cardBrand}</p></div>
                    <div><span className="text-gray-600">Issuing Bank:</span><p className="font-medium">{formData.cardIssuingBank}</p></div>
                    <div><span className="text-gray-600">Max Amount:</span><p className="font-medium">₹{parseInt(formData.maxAmount).toLocaleString()}</p></div>
                  </div>
                ) : (
                  <p className="text-gray-600">No credit card preferences set</p>
                )}
              </div>
              <div className="flex items-center space-x-3 mt-4 mx-2">
                  <input type="checkbox" checked={formData.confirmed} onChange={(e) => handleInputChange('confirmed', e.target.checked)} className="w-4 h-4 text-indigo-600 focus:ring-indigo-500 rounded" />
                  <label className="text-gray-700 font-medium">I confirm that all information is correct</label>
                </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between pt-8 mt-8 border-t border-gray-200">
            <button type="button" onClick={handleBack} disabled={currentStep === 1} className={`px-6 py-3 rounded-xl font-medium transition-colors ${currentStep === 1 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>Back</button>
            {currentStep < 3 ? (
              <button type="button" onClick={handleNext} className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-indigo-700 transition-colors">Next</button>
            ) : (
              <button type="button" onClick={handleSubmit} disabled={!formData.confirmed} className={`px-6 py-3 rounded-xl font-medium transition-colors ${formData.confirmed ? 'bg-green-600 text-white hover:bg-green-700' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}>Submit</button>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProfileSetup;
