import React, { useState } from "react";

const cashNeeders = [
  {
    id: 1,
    name: "Arjun Kumar",
    photo: "/profile/card_user3.jpg",
    reqTime: "4 mins ago",
    amount: "₹500",
    message: "Need cash urgently for groceries",
    distance: "0.8 km",
    location: "T. Nagar, Chennai"
  },
  {
    id: 2,
    name: "Vikram Prasad",
    photo: "/profile/card_user5.jpg",
    reqTime: "2 mins ago",
    amount: "₹800",
    message: "Immediate cash needed for emergency",
    distance: "0.5 km",
    location: "K.K.Nagar, Chennai"
  },
  {
    id: 3,
    name: "Kavya Dharshini",
    photo: "/profile/card_user6.jpg",
    reqTime: "15 mins ago",
    amount: "₹100",
    message: "Need cash for tickets",
    distance: "0.5 km",
    location: "Anna Nagar, Chennai"
  }
];


const UpiCashProvider = () => {
  const [isAvailable, setIsAvailable] = useState(false);
  const [maxAmount, setMaxAmount] = useState("");
  const [time, setTime] = useState("");
  const [showCards, setShowCards] = useState(false);
  const [selectedDuration, setSelectedDuration] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isAvailable && maxAmount && time) {
      setShowCards(true);
    }
  };

  const durationOptions = [
    { value: "30min", label: "30 minutes" },
    { value: "1hour", label: "1 hour" },
    { value: "2hours", label: "2 hours" },
    { value: "4hours", label: "4 hours" }
  ];

  const LocationIcon = () => (
    <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
    </svg>
  );

  const ClockIcon = () => (
    <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
    </svg>
  );

  return (
    <section className="py-8 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-teal-500 to-teal-600 bg-clip-text text-transparent mb-3">
            Become a Cash Provider
          </h1>
          <p className="text-gray-600 text-lg">
            Help others by providing cash in exchange for UPI payments. Set your availability and start earning.
          </p>
        </div>

        {/* Availability Form */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 sm:p-8 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-800">Set Your Availability</h2>
            <div className="flex items-center">
              <div className={`w-3 h-3 rounded-full mr-2 ${isAvailable ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`}></div>
              <span className="text-sm font-medium text-gray-600">
                {isAvailable ? 'Available' : 'Not Available'}
              </span>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            {/* Availability Toggle */}
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl mb-6">
              <span className="text-gray-700 font-medium">I want to provide cash services</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={isAvailable}
                  onChange={(e) => setIsAvailable(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-12 h-6 bg-gray-300 peer-focus:ring-2 peer-focus:ring-teal-300 rounded-full peer peer-checked:after:translate-x-6 peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-teal-500"></div>
              </label>
            </div>

            {isAvailable && (
              <div className="space-y-6">
                {/* Max Amount */}
                <div>
                  <label className="block text-xl font-semibold text-gray-700 mb-3">
                    Maximum Amount You Can Provide
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <span className="text-gray-500 text-lg">₹</span>
                    </div>
                    <input
                      type="number"
                      value={maxAmount}
                      onChange={(e) => setMaxAmount(e.target.value)}
                      placeholder="Enter maximum amount"
                      required
                      className="w-full pl-10 pr-2 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 bg-white outline-none transition-all text-lg font-medium"
                    />
                  </div>
                  <p className="text-sm text-amber-500 mt-2">
                    This is the maximum amount you're comfortable exchanging at once.
                  </p>
                </div>

                {/* Duration */}
                <div>
                  <label className="block text-xl font-semibold text-gray-700 mb-3">
                    Available Duration
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {durationOptions.map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => {
                          setSelectedDuration(option.value);
                          setTime(option.label);
                        }}
                        className={`p-2 border-2 rounded-xl text-center transition-all ${
                          selectedDuration === option.value
                            ? 'border-teal-500 bg-teal-50 text-teal-700 font-semibold'
                            : 'border-gray-200 bg-gray-50 text-gray-600 hover:border-gray-300'
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Additional Info */}
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <svg className="w-5 h-5 text-amber-500 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"/>
                      </svg>
                    </div>
                    <div className="ml-3">
                      <p className="text-sm text-amber-500">
                        <strong>Note:</strong> You'll receive requests from users within your area. Make sure to verify UPI payments before providing cash.
                      </p>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-teal-500 to-blue-500 hover:from-teal-600 hover:to-blue-600 text-white py-4 rounded-xl font-bold text-lg transition-all shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
                >
                  Start Receiving Requests
                </button>
              </div>
            )}
          </form>
        </div>

        {/* Requests Section - Show below form after submit */}
        {showCards && (
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 sm:p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800">Incoming Requests</h2>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-gray-600">
                  {cashNeeders.length} Active Requests
                </span>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              {cashNeeders.map((user) => (
                <div key={user.id} className="bg-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-md border border-gray-200 transition-all duration-300 transform hover:scale-[1.01]">
                  {/* User Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <img
                          src={user.photo}
                          alt={user.name}
                          className="w-14 h-14 rounded-xl border-2 border-gray-100 object-cover"
                        />
                        <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white"></div>
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-800">{user.name}</h3>
                        <div className="flex items-center space-x-1 mt-1">
                          <ClockIcon />
                          <span className="text-sm text-gray-600">{user.reqTime}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Amount Card */}
                  <div className="bg-gradient-to-r from-teal-50 to-blue-50 border border-teal-200 rounded-xl p-4 mb-4">
                    <div className="text-center">
                      <p className="text-sm text-gray-600 mb-1">Amount Requested</p>
                      <p className="text-2xl font-bold text-teal-600">{user.amount}</p>
                      <p className="text-sm text-gray-700 mt-2">{user.message}</p>
                    </div>
                  </div>

                  {/* User Details */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-2">
                        <LocationIcon />
                        <span className="text-gray-600">Distance</span>
                      </div>
                      <span className="font-medium text-gray-800">{user.distance}</span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-3">
                    <button className="flex-1 bg-teal-500 hover:bg-teal-600 text-white py-3 rounded-xl font-semibold text-sm transition-all shadow-md hover:shadow-lg transform hover:scale-[1.02]">
                      Accept Request
                    </button>
                    <button className="px-4 py-3 border border-gray-300 hover:border-gray-400 text-gray-600 rounded-xl font-semibold text-sm transition-all hover:bg-gray-100">
                      Decline
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty State - Show when form not submitted */}
        {!showCards && isAvailable && (
          <div className="text-center py-8">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Ready to Receive Requests</h3>
            <p className="text-gray-500 mb-4">
              Submit the form above to start seeing cash exchange requests from users in your area.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default UpiCashProvider;