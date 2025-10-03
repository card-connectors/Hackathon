import React, { useState } from "react";

// Star Rating Component
const StarRating = ({ rating, onRatingChange, readOnly = false }) => {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          onClick={() => !readOnly && onRatingChange(star)}
          xmlns="http://www.w3.org/2000/svg"
          className={`w-6 h-6 transition-all duration-200 ${
            star <= rating 
              ? "text-yellow-400 fill-current drop-shadow-sm" 
              : "text-gray-300 fill-current"
          } ${!readOnly ? "cursor-pointer hover:scale-125 hover:text-yellow-300" : ""}`}
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.966a1 1 0 00.95.69h4.174c.969 0 1.371 1.24.588 1.81l-3.375 2.45a1 1 0 00-.364 1.118l1.286 3.966c.3.921-.755 1.688-1.54 1.118l-3.375-2.45a1 1 0 00-1.175 0l-3.375 2.45c-.784.57-1.838-.197-1.539-1.118l1.285-3.966a1 1 0 00-.364-1.118L2.05 9.393c-.783-.57-.38-1.81.588-1.81h4.174a1 1 0 00.95-.69l1.287-3.966z" />
        </svg>
      ))}
    </div>
  );
};

const RequestSentDashboard = () => {
  const [requestTypeToggle, setRequestTypeToggle] = useState("Cash");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [dateFilter, setDateFilter] = useState("All");

  const [cashRequests, setCashRequests] = useState([
    { id: "REQ001", date: "2025-10-01T10:30", user: "Suresh Rathi", place: "Chennai", amount: 5000, status: "Pending", rating: 0 },
    { id: "REQ002", date: "2025-09-28T15:20", user: "Anjali Verma", place: "Chennai", amount: 12000, status: "Accepted", rating: 4 },
  ]);

  const [creditCardRequests, setCreditCardRequests] = useState([
    { id: "CC001", date: "2025-09-30T09:15", user: "Rahul Sharma", place: "Chennai", amount: 15000, status: "Completed", rating: 5, cardType: "SBI SimplyClick" },
    { id: "CC002", date: "2025-10-02T11:00", user: "Priya Singh", place: "Chennai", amount: 7000, status: "Cancelled", rating: 0, cardType: "HDFC Regalia" },
  ]);

  const updateRating = (requestId, newRating) => {
    if (requestTypeToggle === "Cash") {
      setCashRequests(prev => prev.map(req => req.id === requestId ? { ...req, rating: newRating } : req));
    } else {
      setCreditCardRequests(prev => prev.map(req => req.id === requestId ? { ...req, rating: newRating } : req));
    }
  };


  const formatDateTime = (isoString) => {
    const date = new Date(isoString);
    const options = { month: "short", day: "numeric" };
    const dateStr = date.toLocaleDateString("en-US", options);
    let hours = date.getHours();
    const minutes = date.getMinutes().toString().padStart(2, "0");
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12;
    return { date: dateStr, time: `${hours}:${minutes} ${ampm}` };
  };

  const checkDateFilter = (reqDate) => {
    const req = new Date(reqDate);
    const today = new Date();
    const oneWeekAgo = new Date(); oneWeekAgo.setDate(today.getDate() - 7);

    if (dateFilter === "This Week") return req >= oneWeekAgo;
    if (dateFilter === "This Month") return req.getMonth() === today.getMonth() && req.getFullYear() === today.getFullYear();
    if (dateFilter === "Previous Month") return req.getMonth() === today.getMonth() - 1 && req.getFullYear() === today.getFullYear();
    return true;
  };

  const getFilteredRequests = () => {
    const currentRequests = requestTypeToggle === "Cash" ? cashRequests : creditCardRequests;
    return currentRequests.filter((req) => {
      const matchesSearch = req.user.toLowerCase().includes(searchQuery.toLowerCase()) || req.id.toLowerCase().includes(searchQuery.toLowerCase()) || req.amount.toString().includes(searchQuery);
      const matchesStatus = statusFilter ? req.status === statusFilter : true;
      const matchesDate = checkDateFilter(req.date);
      return matchesSearch && matchesStatus && matchesDate;
    });
  };

  const filteredRequests = getFilteredRequests();
  const statusColors = {
    Pending: "bg-yellow-50 text-yellow-800 border-yellow-200",
    Accepted: "bg-green-50 text-green-800 border-green-200",
    Completed: "bg-blue-50 text-blue-800 border-blue-200",
    Cancelled: "bg-red-50 text-red-800 border-red-200",
  };

  return (
    <div className="p-6 space-y-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Track and manage all your outgoing requests</h1>
        </div>
      </div>

      {/* Toggle */}
      <div className="flex gap-3 p-1 bg-gray-100 rounded-2xl w-fit">
        {["Cash", "Credit Card"].map((type) => (
          <button
            key={type}
            className={`px-8 py-3 rounded-xl font-semibold transition-all duration-300 ${
              requestTypeToggle === type
                ? "bg-white text-gray-900 shadow-lg border border-gray-200"
                : "text-gray-600 hover:text-gray-900 hover:bg-white/50"
            }`}
            onClick={() => setRequestTypeToggle(type)}
          >
            {type} Requests
          </button>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
        <div className="flex flex-wrap gap-4 items-center">
          {/* Search */}
          <div className="relative flex-1 min-w-[300px]">
            <div className="relative">
              <svg
                className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1110.5 3a7.5 7.5 0 016.15 13.65z" />
              </svg>
              <input
                type="text"
                placeholder="Search by username, request ID, amount..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white transition-all duration-200"
              />
            </div>
          </div>

          {/* Status */}
          <div className="relative">
            <div className="relative">
              <svg
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="pl-10 pr-8 py-3 border border-gray-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 appearance-none transition-all duration-200"
              >
                <option value="">All Status</option>
                <option value="Pending">Pending</option>
                <option value="Accepted">Accepted</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
              </select>
              <svg
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>

          {/* Date */}
          <div className="relative">
            <div className="relative">
              <svg
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <select
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="pl-10 pr-8 py-3 border border-gray-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 appearance-none transition-all duration-200"
              >
                <option value="All">All Dates</option>
                <option value="This Week">This Week</option>
                <option value="This Month">This Month</option>
                <option value="Previous Month">Previous Month</option>
              </select>
              <svg
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredRequests.length > 0 ? filteredRequests.map((req) => {
          const { date, time } = formatDateTime(req.date);
          return (
            <div 
              key={req.id} 
              className="bg-white p-6 rounded-2xl border border-gray-200 hover:shadow-xl hover:border-gray-300 transition-all duration-300 group"
            >
              {/* Header */}
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-200">
                    {req.id}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-sm text-gray-500">{req.place}</span>
                  </div>
                </div>
                <span className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${statusColors[req.status]} transition-all duration-200`}>
                  {req.status}
                </span>
              </div>

              {/* User and Details */}
              <div className="space-y-4 mb-6">
                <div className="flex items-center gap-3">
                 
                  <div>
                    <div className="font-semibold text-gray-900">{req.user}</div>
                    <div className="text-sm text-gray-500">{date} • {time}</div>
                  </div>
                </div>

                {requestTypeToggle === "Credit Card" && (
                  <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
                    <div className="text-sm text-gray-600">Card Type</div>
                    <div className="font-medium text-gray-900">{req.cardType}</div>
                  </div>
                )}

                <div className="bg-gradient-to-r from-gray-50 to-white p-4 rounded-xl border border-gray-200">
                  <div className="text-sm text-gray-600 mb-1">Amount</div>
                  <div className="text-2xl font-bold text-gray-900">₹{req.amount.toLocaleString()}</div>
                </div>
              </div>

              {/* Review Section */}
              <div className="border-t border-gray-100 pt-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">Add Review</span>
                  <StarRating
                    rating={req.rating}
                    onRatingChange={(newRating) => updateRating(req.id, newRating)}
                    readOnly={req.status === "Cancelled" || req.status === "Pending"}
                  />
                </div>
              </div>

              {/* Action Button */}
              {req.status === "Pending" && (
                <button
                  className="w-full mt-4 px-4 py-3 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-all duration-200 font-medium text-sm shadow-sm hover:shadow-md flex items-center justify-center gap-2"
                >
                  Cancel Request
                </button>
              )}
            </div>
          );
        }) : (
          <div className="col-span-full text-center py-16">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No requests found</h3>
            <p className="text-gray-500">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RequestSentDashboard;