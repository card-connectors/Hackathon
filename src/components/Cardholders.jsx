import React, { useState } from "react";

const cardholders = [
  { name: "Suresh Kannan", card: "SBI SimplyClick", location: "T. Nagar, Chennai", rating: 4.7, photo: "/profile/card_user1.jpg", spending: "₹5,000 – ₹20,000", note: "Looking for shared tech or travel expenses." },
  { name: "Janani Priya", card: "HDFC Millennia", location: "Velachery, Chennai", rating: 4.9, photo: "/profile/card_user2.jpg", spending: "₹2,000 – ₹10,000", note: "Shopping, online deals, and grocery savings." },
  { name: "Rohit Shankar", card: "ICICI Coral", location: "Adyar, Chennai", rating: 4.5, photo: "/profile/card_user3.jpg", spending: "₹1,000 – ₹15,000", note: "Dining, electronics, and daily needs." },
  { name: "Priya Darshini", card: "Axis Neo", location: "T. Nagar, Chennai", rating: 4.8, photo: "/profile/card_user4.jpg", spending: "₹3,000 – ₹12,000", note: "Interested in shared travel and fashion deals." },
  { name: "Aditya Raj", card: "Kotak League", location: "Velachery, Chennai", rating: 4.6, photo: "/profile/card_user5.jpg", spending: "₹4,000 – ₹18,000", note: "Groceries, gym membership, local services." },
  { name: "Charanya Devi", card: "Amazon Pay ICICI", location: "Adyar, Chennai", rating: 5.0, photo: "/profile/card_user6.jpg", spending: "₹6,000 – ₹25,000", note: "Loves tech gadgets and discount combos." },
  { name: "Divya Shree", card: "HDFC Millennia", location: "T. Nagar, Chennai", rating: 4.9, photo: "/profile/card_user7.jpg", spending: "₹3,000 – ₹15,000", note: "Interested in shared fashion or subscription plans." },
  { name: "Rahul Kumar", card: "Axis Neo", location: "Velachery, Chennai", rating: 4.6, photo: "/profile/card_user8.jpg", spending: "₹2,000 – ₹10,000", note: "Seeks split bills for online tools & food apps." },
  { name: "Keerthi Krishnan", card: "ICICI Amazon Pay", location: "Adyar, Chennai", rating: 5.0, photo: "/profile/card_user9.jpg", spending: "₹7,000 – ₹25,000", note: "Looking for shared gadget or education purchases." }
];


// Bank Colors for subtle accents
const bankColors = {
  "SBI": "border-l-blue-500 bg-blue-50",
  "HDFC": "border-l-purple-500 bg-purple-50",
  "ICICI": "border-l-orange-500 bg-orange-50",
  "Axis": "border-l-red-500 bg-red-50",
  "Kotak": "border-l-green-500 bg-green-50",
  "Amazon": "border-l-yellow-500 bg-yellow-50",
  "Default": "border-l-gray-500 bg-gray-50"
};

const getCardColor = (cardName) => bankColors[cardName.split(' ')[0]] || bankColors.Default;

const Cardholders = () => {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [hovered, setHovered] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);

  const cardTypes = ["All", ...new Set(cardholders.map(u => u.card.split(' ')[0]))];

  const filteredUsers = cardholders.filter(u => {
    const cardFirst = u.card.split(' ')[0];
    const matchCard = filter === "All" || cardFirst === filter;
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.card.toLowerCase().includes(search.toLowerCase()) ||
      u.location.toLowerCase().includes(search.toLowerCase());
    return matchCard && matchSearch;
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Request sent successfully!");
    setSelectedUser(null);
  };

  return (
    <section className="py-10 bg-gray-50 ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-2xl bg-gradient-to-r from-cyan-600 to-cyan-500 md:text-5xl font-bold text-transparent bg-clip-text mb-4 ">
            Available Cardholders
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Connect with verified cardholders to maximize your credit card benefits and unlock exclusive offers.
          </p>
        </div>

        {/* Filter and Search */}
        <div className="flex flex-col lg:flex-row gap-6 mb-8">
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="Search by name, card, or location..."
              className="w-full px-12 py-4 rounded-2xl border border-gray-300 focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none shadow-sm bg-white"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>

          <div className="flex flex-wrap gap-3">
            {cardTypes.map(type => (
              <button
                key={type}
                onClick={() => setFilter(type)}
                className={`px-5 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${filter === type
                    ? "bg-cyan-600 text-white border-2 border-cyan-600 shadow-lg"
                    : "bg-white text-gray-700 border border-gray-300 shadow-sm hover:border-cyan-300"
                  }`}
              >
                {type === "All" ? "All Cards" : type}
              </button>
            ))}
          </div>
        </div>

        {/* Card Grid */}
        <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {filteredUsers.map((user, idx) => (
            <div
              key={idx}
              onMouseEnter={() => setHovered(idx)}
              onMouseLeave={() => setHovered(null)}
              className={`group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform ${hovered === idx ? "scale-105 -translate-y-2" : ""
                } border border-gray-100 overflow-hidden`}
            >
              {/* Header with Consistent Color */}
              <div className="bg-gradient-to-r from-cyan-600 to-cyan-500 p-6 border-b text-white">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <img src={user.photo} alt={user.name} className="w-14 h-14 rounded-full border-2 border-white object-cover shadow-md" />
                    <div>
                      <h3 className="text-lg font-bold">{user.name}</h3>
                      <p className="text-sm text-cyan-100">{user.location}</p>
                    </div>
                  </div>
                  {/* Rating */}
                  <div className="flex items-center bg-white/30 px-3 py-1 rounded-xl text-sm font-semibold">
                    <svg className="w-4 h-4 text-yellow-400 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927C9.325 2.133 10.675 2.133 10.951 2.927l1.217 3.725a1 1 0 00.95.69h3.92c.969 0 1.371 1.24.588 1.81l-3.178 2.31a1 1 0 00-.364 1.118l1.218 3.726c.276.794-.69 1.45-1.403.976l-3.177-2.31a1 1 0 00-1.175 0l-3.178 2.31c-.713.474-1.679-.182-1.403-.976l1.218-3.726a1 1 0 00-.364-1.118L2.067 9.152c-.783-.57-.38-1.81.588-1.81h3.92a1 1 0 00.95-.69l1.217-3.725z" />
                    </svg>
                    {user.rating}
                  </div>
                </div>
              </div>

              {/* Body with Bank-specific Accent */}
              <div className="p-6">
                {/* Card Type with Bank Color Accent */}
                <div className={`${getCardColor(user.card)} p-4 rounded-lg mb-4 border-l-4`}>
                  <p className="text-gray-600 text-sm">Card Type</p>
                  <p className="font-bold text-lg text-gray-900">{user.card}</p>
                </div>

                <div className="mb-4">
                  <p className="text-gray-600 text-sm">Spending Range</p>
                  <p className="font-bold text-gray-900">{user.spending}</p>
                </div>
                <div className="mb-6 italic text-gray-700">"{user.note}"</div>
                <button
                  onClick={() => setSelectedUser(user)}
                  className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-semibold py-3 rounded-lg transition-all duration-300"
                >
                  Connect Now
                </button>
              </div>
            </div>
          ))}
        </div>

        <button
          className="w-full mt-6 py-3 bg-cyan-600 hover:bg-cyan-700 text-white font-semibold rounded-lg transition-colors "
        >
          Explore All
        </button>

        {/* No Results */}
        {filteredUsers.length === 0 && (
          <div className="text-center mt-12 py-12">
            <div className="w-24 h-24 mx-auto mb-4 bg-gray-200 rounded-full flex items-center justify-center">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No cardholders found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria</p>
          </div>
        )}

        {/* Modal */}
        {selectedUser && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl relative">
              <button
                onClick={() => setSelectedUser(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 z-10"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <div className="flex flex-col md:flex-row">
                {/* Left Side - Profile Info */}
                <div className="md:w-2/5 p-6 bg-gradient-to-b from-cyan-50 to-white border-b md:border-b-0 md:border-r border-gray-200">
                  <div className="text-center space-y-4">
                    {/* Profile Image */}
                    <img
                      src={selectedUser.photo}
                      alt={selectedUser.name}
                      className="w-20 h-20 rounded-full border-4 border-white shadow-lg mx-auto object-cover"
                    />

                    {/* Name and Rating */}
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{selectedUser.name}</h3>
                      <div className="flex items-center justify-center space-x-2 mb-3">
                        <div className="flex items-center bg-amber-100 px-3 py-1 rounded-full text-sm font-semibold text-amber-800">
                          <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927C9.325 2.133 10.675 2.133 10.951 2.927l1.217 3.725a1 1 0 00.95.69h3.92c.969 0 1.371 1.24.588 1.81l-3.178 2.31a1 1 0 00-.364 1.118l1.218 3.726c.276.794-.69 1.45-1.403.976l-3.177-2.31a1 1 0 00-1.175 0l-3.178 2.31c-.713.474-1.679-.182-1.403-.976l1.218-3.726a1 1 0 00-.364-1.118L2.067 9.152c-.783-.57-.38-1.81.588-1.81h3.92a1 1 0 00.95-.69l1.217-3.725z" />
                          </svg>
                          {selectedUser.rating}
                        </div>
                      </div>
                      <p className="text-gray-600 text-sm flex items-center justify-center">
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        </svg>
                        {selectedUser.location}
                      </p>
                    </div>

                    {/* Card Info with Bank Color */}
                    <div className={`${getCardColor(selectedUser.card)} p-4 rounded-lg border-l-4`}>
                      <p className="text-gray-600 text-sm mb-1">Card Type</p>
                      <p className="font-bold text-gray-900">{selectedUser.card}</p>
                    </div>

                    {/* Spending Range */}
                    <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                      <p className="text-gray-600 text-sm mb-1">Spending Range</p>
                      <p className="text-xl font-bold text-cyan-600">{selectedUser.spending}</p>
                    </div>

                  </div>
                </div>

                {/* Right Side - Form */}
                <div className="md:w-3/5 p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-6">Send Request to {selectedUser.name}</h3>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Preferred Location
                      </label>
                      <input
                        type="text"
                        placeholder="e.g., Premium Mall, Tech Store, Restaurant"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-colors"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Amount (₹)
                      </label>
                      <input
                        type="number"
                        placeholder="Enter amount in rupees"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-colors"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Request Message
                      </label>
                      <textarea
                        placeholder="Describe your request and how you'd like to collaborate..."
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none resize-none transition-colors"
                        rows={4}
                        required
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-semibold py-3 rounded-lg transition-colors mt-2"
                    >
                      Send Request
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

export default Cardholders;