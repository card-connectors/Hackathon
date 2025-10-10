import React, { useState } from "react";

const RequestSentDetails = () => {
  const [requestTypeToggle, setRequestTypeToggle] = useState("Cash");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [dateFilter, setDateFilter] = useState("All");

  const [cashRequests, setCashRequests] = useState([
    { id: "REQ001", date: "2025-10-01T10:30", user: "Suresh Kumar", place: "Chennai", amount: 5000, status: "Pending" },
    { id: "REQ002", date: "2025-09-28T15:20", user: "Anjana Devi", place: "Chennai", amount: 12000, status: "Accepted" },
  ]);

  const [creditCardRequests, setCreditCardRequests] = useState([
    { id: "CC001", date: "2025-09-30T09:15", user: "Rahul Raj", place: "Chennai", amount: 15000, status: "Accepted", cardType: "SBI SimplyClick", purpose: "Electronics" },
    { id: "CC002", date: "2025-10-02T11:00", user: "Jeevitha Kamal", place: "Chennai", amount: 7000, status: "Cancelled", cardType: "HDFC Regalia", purpose: "Groceries" },
  ]);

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
      const matchesSearch = req.user.toLowerCase().includes(searchQuery.toLowerCase()) || req.amount.toString().includes(searchQuery);
      const matchesStatus = statusFilter ? req.status === statusFilter : true;
      const matchesDate = checkDateFilter(req.date);
      return matchesSearch && matchesStatus && matchesDate;
    });
  };

  const filteredRequests = getFilteredRequests();

  const statusColors = {
    Pending: "bg-yellow-50 text-yellow-800 border-yellow-200",
    Accepted: "bg-green-50 text-green-800 border-green-200",
    Cancelled: "bg-red-50 text-red-800 border-red-200",
  };

  return (
    <div className="p-6 space-y-8 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-4">Track and manage all your outgoing requests</h1>

      {/* Toggle */}
      <div className="flex gap-3 p-1 bg-gray-100 rounded-2xl w-fit mb-6">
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
      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm mb-6 flex flex-wrap gap-4">
        <input
          type="text"
          placeholder="Search by username or amount..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="flex-1 min-w-[300px] pl-4 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white transition-all duration-200"
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="pl-4 pr-8 py-3 border border-gray-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 appearance-none transition-all duration-200"
        >
          <option value="">All Status</option>
          <option value="Pending">Pending</option>
          <option value="Accepted">Accepted</option>
          <option value="Cancelled">Cancelled</option>
        </select>
        <select
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value)}
          className="pl-4 pr-8 py-3 border border-gray-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 appearance-none transition-all duration-200"
        >
          <option value="All">All Dates</option>
          <option value="This Week">This Week</option>
          <option value="This Month">This Month</option>
          <option value="Previous Month">Previous Month</option>
        </select>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredRequests.length > 0 ? filteredRequests.map((req) => {
          const { date, time } = formatDateTime(req.date);
          return (
            <div key={req.id} className="bg-white p-6 rounded-2xl border border-gray-200 hover:shadow-xl hover:border-gray-300 transition-all duration-300">
              
              {/* Header */}
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="font-semibold text-gray-900">{req.user}</div>
                  <div className="text-sm text-gray-500"> {req.place}</div>
                  <div className="text-sm text-gray-500">{date} • {time}</div>
                </div>
                <span className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${statusColors[req.status]}`}>
                  {req.status}
                </span>
              </div>

              {/* Details */}
              <div className="space-y-4 mb-4">
                {requestTypeToggle === "Credit Card" && (
                  <div className="bg-gray-50 p-3 rounded-lg border border-gray-200 space-y-1">
                    <div className="text-sm text-gray-600">Card Type</div>
                    <div className="font-medium text-gray-900">{req.cardType}</div>
                  </div>
                )}

                <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                  <div className="text-sm text-gray-600 mb-1">Amount</div>
                  <div className="text-2xl font-bold text-gray-900">₹{req.amount.toLocaleString()}</div>
                </div>
              </div>

              {/* Action Buttons */}
              {req.status === "Pending" && requestTypeToggle === "Cash" && (
                <button className="w-full mt-4 px-4 py-3 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-all duration-200 font-medium">
                  Cancel Request
                </button>
              )}

              {req.status === "Accepted" && requestTypeToggle === "Cash" && (
                <div className="flex gap-3">
                  <button className="flex-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-xl hover:bg-blue-200 transition-all duration-200 font-medium">Chat</button>
                  <button className="flex-1 px-3 py-1 bg-indigo-100 text-indigo-700 rounded-xl hover:bg-indigo-200 transition-all duration-200 font-medium">Call</button>
                  <button className="flex-2 px-3 py-1 bg-green-100 text-green-700 rounded-xl hover:bg-green-200 transition-all duration-200 font-medium">Received Cash</button>
                </div>
              )}

              {req.status === "Accepted" && requestTypeToggle === "Credit Card" && (
                <div className="flex gap-3">
                  <button className="flex-1 px-4 py-3 bg-blue-100 text-blue-700 rounded-xl hover:bg-blue-200 transition-all duration-200 font-medium">Chat</button>
                  <button className="flex-1 px-4 py-3 bg-indigo-100 text-indigo-700 rounded-xl hover:bg-indigo-200 transition-all duration-200 font-medium">Call</button>
                  <button className="flex-1 px-4 py-3 bg-green-100 text-green-700 rounded-xl hover:bg-green-200 transition-all duration-200 font-medium">Purchased</button>
                </div>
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

export default RequestSentDetails;
