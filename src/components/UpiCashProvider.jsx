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
  const [acceptedRequests, setAcceptedRequests] = useState([]); // ✅ Track accepted

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isAvailable && maxAmount && time) {
      setShowCards(true);
    }
  };

  const handleAccept = (id) => {
    if (!acceptedRequests.includes(id)) {
      setAcceptedRequests([...acceptedRequests, id]);
    }
  };

  const handleEndDeal = (id) => {
    setAcceptedRequests(acceptedRequests.filter((reqId) => reqId !== id));
  };

  const durationOptions = [
    { value: "30min", label: "30 minutes" },
    { value: "1hour", label: "1 hour" },
    { value: "2hours", label: "2 hours" },
    { value: "4hours", label: "4 hours" }
  ];

  const LocationIcon = () => (
    <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );

  const ClockIcon = () => (
    <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );

  return (
    <section className="py-8 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* HEADER + FORM unchanged */}
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-teal-500 to-teal-600 bg-clip-text text-transparent mb-3">
            Become a Cash Provider
          </h1>
          <p className="text-gray-600 text-lg">
            Help others by providing cash in exchange for UPI payments. Set your availability and start earning.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 sm:p-8 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-800">Set Your Availability</h2>
            <div className="flex items-center">
              <div className={`w-3 h-3 rounded-full mr-2 ${isAvailable ? "bg-green-500 animate-pulse" : "bg-gray-400"}`}></div>
              <span className="text-sm font-medium text-gray-600">{isAvailable ? "Available" : "Not Available"}</span>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            {/* same toggle + inputs */}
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
                <div>
                  <label className="block text-xl font-semibold text-gray-700 mb-3">Maximum Amount You Can Provide</label>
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
                </div>

                <div>
                  <label className="block text-xl font-semibold text-gray-700 mb-3">Available Duration</label>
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
                            ? "border-teal-500 bg-teal-50 text-teal-700 font-semibold"
                            : "border-gray-200 bg-gray-50 text-gray-600 hover:border-gray-300"
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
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

        {/* REQUEST CARDS */}
        {showCards && (
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 sm:p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800">Incoming Requests</h2>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-gray-600">{cashNeeders.length} Active Requests</span>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              {cashNeeders.map((user) => {
                const isAccepted = acceptedRequests.includes(user.id);
                return (
                  <div
                    key={user.id}
                    className={`bg-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-md border transition-all duration-300 transform hover:scale-[1.01] ${
                      isAccepted ? "border-green-300 bg-green-50" : "border-gray-200"
                    }`}
                  >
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

                    <div className="bg-gradient-to-r from-teal-50 to-blue-50 border border-teal-200 rounded-xl p-4 mb-4">
                      <div className="text-center">
                        <p className="text-sm text-gray-600 mb-1">Amount Requested</p>
                        <p className="text-2xl font-bold text-teal-600">{user.amount}</p>
                        <p className="text-sm text-gray-700 mt-2">{user.message}</p>
                      </div>
                    </div>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center space-x-2">
                          <LocationIcon />
                          <span className="text-gray-600">Distance</span>
                        </div>
                        <span className="font-medium text-gray-800">{user.distance}</span>
                      </div>
                    </div>

                    {/* ✅ Only buttons changed below */}
                    {!isAccepted ? (
                      <div className="flex space-x-3">
                        <button
                          onClick={() => handleAccept(user.id)}
                          className="flex-1 bg-teal-500 hover:bg-teal-600 text-white py-3 rounded-xl font-semibold text-sm shadow-md hover:shadow-lg transform hover:scale-[1.02]"
                        >
                          Accept Request
                        </button>
                        <button className="px-4 py-3 border border-gray-300 hover:border-gray-400 text-gray-600 rounded-xl font-semibold text-sm hover:bg-gray-100">
                          Decline
                        </button>
                      </div>
                    ) : (
                      <div className="flex flex-col space-y-3">
                        <div className="flex space-x-3">
                          <button className="flex-1 bg-green-500 hover:bg-green-600 text-white py-3 rounded-xl font-semibold text-sm shadow-md hover:shadow-lg">
                            Call
                          </button>
                          <button
                            onClick={() => handleEndDeal(user.id)}
                            className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-xl font-semibold text-sm shadow-md hover:shadow-lg"
                          >
                            Received UPI
                          </button>
                        </div>
                        <p className="text-center text-sm text-green-700 font-medium">
                          Request accepted — waiting for UPI confirmation
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default UpiCashProvider;
