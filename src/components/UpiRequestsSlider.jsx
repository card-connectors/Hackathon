import React, { useRef, useState } from "react";

const upiRequests = [
  {
    id: 1,
    name: "Rahul Prasad",
    location: "Bus Terminus, KK Nagar",
    rating: 4.8,
    photo: "../../public/profile/card_user1.jpg",
    amountRange: "₹1,000 – ₹5,000",
    availability: "Available for next 1 hour",
  },
  {
    id: 2,
    name: "Meena Krithika",
    location: "Metro Station, Ashok Nagar",
    rating: 5.0,
    photo: "../../public/profile/card_user2.jpg",
    amountRange: "₹2,000 – ₹6,000",
    availability: "Available for 30 minutes",
  },
  {
    id: 3,
    name: "Vasu Devan",
    location: "Metro Station, Ashok Nagar",
    rating: 4.6,
    photo: "../../public/profile/card_user3.jpg",
    amountRange: "₹5,000 – ₹10,000",
    availability: "Leaving soon",
  },
  {
    id: 4,
    name: "Mathi Priya",
    location: "Temple, Vadapalani",
    rating: 4.9,
    photo: "../../public/profile/card_user4.jpg",
    amountRange: "₹3,000 – ₹7,000",
    availability: "Available for next 45 minutes",
  },
  {
    id: 5,
    name: "Rohan Jayakumar",
    location: "Jawaharlal Nehru Road, KK Nagar",
    rating: 4.7,
    photo: "../../public/profile/card_user5.jpg",
    amountRange: "₹2,500 – ₹8,000",
    availability: "Available for next 2 hours",
  },
  {
    id: 6,
    name: "Saranya Devi",
    location: "Bus Terminus, KK Nagar",
    rating: 4.9,
    photo: "../../public/profile/card_user6.jpg",
    amountRange: "₹1,500 – ₹5,500",
    availability: "Available for 1 hour",
  },
  {
    id: 7,
    name: "Santhiya Devi",
    location: "Metro Station, Vadapalani",
    rating: 4.6,
    photo: "../../public/profile/card_user7.jpg",
    amountRange: "₹3,000 – ₹6,500",
    availability: "Leaving soon",
  },
  {
    id: 8,
    name: "Karan Dev",
    location: "Mall, Vadapalani",
    rating: 4.8,
    photo: "../../public/profile/card_user8.jpg",
    amountRange: "₹2,000 – ₹5,000",
    availability: "Available for next 1 hour",
  },
];

const UpiRequestsSlider = () => {
  const scrollRef = useRef(null);
  const [modalUser, setModalUser] = useState(null);
  const [showThankYou, setShowThankYou] = useState(false);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 320;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const openModal = (user) => setModalUser(user);
  const closeModal = () => setModalUser(null);

  const handleSendRequest = () => {
    // Close the user modal
    closeModal();

    // Show thank you message
    setShowThankYou(true);

    // Auto-close the thank-you modal after 3 seconds
    setTimeout(() => setShowThankYou(false), 3000);
  };

  return (
    <section className="py-5 bg-gray-50 relative" id="upitocash">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-teal-500 to-teal-600 bg-clip-text text-transparent mb-3">
            Find Cash Providers Near You
          </h1>
          <p className="text-gray-600 text-lg">
            Connect with users ready to give you cash in exchange for a quick
            UPI payment.
          </p>
        </div>

        {/* Scrollable Cards Container */}
        <div className="relative">
          <div
            ref={scrollRef}
            className="flex gap-5 overflow-x-auto scrollbar-hide scroll-smooth py-4 px-2"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {upiRequests.map((req) => (
              <div
                key={req.id}
                className="min-w-[300px] bg-white rounded-2xl border border-gray-200 p-6 flex flex-col justify-between cursor-pointer transition-all duration-300 shadow-sm hover:shadow-xl hover:-translate-y-2 hover:border-teal-400 flex-shrink-0"
              >
                {/* Profile Section */}
                <div className="flex items-center mb-4">
                  <img
                    src={req.photo}
                    alt={req.name}
                    className="w-14 h-14 rounded-full mr-4 border-2 border-gray-200 object-cover"
                  />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">
                      {req.name}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">{req.location}</p>
                    <p className="text-sm text-amber-500 font-medium">
                      ⭐ {req.rating}
                    </p>
                  </div>
                </div>

                {/* Amount Range */}
                <div className="bg-blue-50 border border-dashed border-teal-400 rounded-xl p-4 text-center mb-4">
                  <p className="text-xs text-gray-600 mb-1">Exchange Limit</p>
                  <p className="text-xl font-bold text-teal-500">
                    {req.amountRange}
                  </p>
                </div>

                {/* Availability */}
                <span className="inline-block text-xs bg-green-50 text-green-600 px-3 py-2 rounded-full mb-5 font-medium">
                  {req.availability}
                </span>

                {/* CTA Button */}
                <button
                  onClick={() => openModal(req)}
                  className="w-full bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white py-3 rounded-lg font-semibold text-sm transition-all duration-300 transform hover:scale-[1.02] shadow-md"
                >
                  Connect / Chat
                </button>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={() => scroll("left")}
            className="absolute left-0 top-1/2 -translate-y-1/2 w-10 h-20 bg-white/90 backdrop-blur-sm border border-gray-300 rounded-lg shadow-lg hover:shadow-xl cursor-pointer text-2xl font-bold text-gray-700 hover:bg-white transition-all duration-200 flex items-center justify-center"
          >
            ‹
          </button>

          <button
            onClick={() => scroll("right")}
            className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-20 bg-white/90 backdrop-blur-sm border border-gray-300 rounded-lg shadow-lg hover:shadow-xl cursor-pointer text-2xl font-bold text-gray-700 hover:bg-white transition-all duration-200 flex items-center justify-center"
          >
            ›
          </button>
        </div>
      </div>

      {/* Request Modal */}
      {modalUser && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md relative animate-scale-in">
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-4xl text-gray-500 hover:text-gray-700 transition-colors duration-200"
            >
              ×
            </button>

            <div className="text-center mb-6">
              <img
                src={modalUser.photo}
                alt={modalUser.name}
                className="w-20 h-20 rounded-full mx-auto mb-3 border-4 border-gray-100"
              />
              <h3 className="text-xl font-semibold text-gray-800 mb-1">
                {modalUser.name}
              </h3>
              <p className="text-sm text-gray-600 mb-2">
                {modalUser.location}
              </p>
              <p className="text-sm font-medium text-amber-500">
                {modalUser.amountRange}
              </p>
            </div>

            <div className="space-y-4">
              <input
                type="text"
                placeholder="Enter amount"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all duration-200 bg-gray-50"
              />
              <textarea
                placeholder="Type your request message"
                rows="3"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none resize-none transition-all duration-200 bg-gray-50"
              ></textarea>
              <button
                onClick={handleSendRequest}
                className="w-full bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white py-3 rounded-lg font-semibold text-base transition-all duration-300 transform hover:scale-[1.02] shadow-md"
              >
                Send Request
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ✅ Thank You Modal */}
      {showThankYou && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white/90 rounded-2xl p-8 w-full max-w-sm text-center animate-fade-in">
            <h3 className="text-2xl font-semibold text-teal-600 mb-3">
              Thank you for your request!
            </h3>
            <p className="text-gray-600">
              The cash holder has been notified and will connect with you shortly.
            </p>
          </div>
        </div>
      )}
    </section>
  );
};

export default UpiRequestsSlider;
