import React, { useState } from "react";

const RequestReceivedDetails = () => {
  const [receivedRequests, setReceivedRequests] = useState([
    {
      id: "CC401",
      date: "2025-10-05T11:30",
      user: "Kumaraguru",
      place: "Chennai",
      amount: 15000,
      message: "Please help me complete a credit card purchase using my card.",
      status: "Pending",
    },
    {
      id: "CC402",
      date: "2025-10-02T15:10",
      user: "Aadhitya Ram",
      place: "Chennai",
      amount: 20000,
      message: "Need assistance with a group credit card transaction.",
      status: "Accepted",
    },
    {
      id: "CC403",
      date: "2025-09-30T13:45",
      user: "Nandhini",
      place: "Chennai",
      amount: 12000,
      message: "Requesting card help for a verified coupon purchase.",
      status: "Declined",
    },
  ]);

  const handleAccept = (id) => {
    setReceivedRequests((prev) =>
      prev.map((req) =>
        req.id === id ? { ...req, status: "Accepted" } : req
      )
    );
  };

  const handleDecline = (id) => {
    setReceivedRequests((prev) =>
      prev.map((req) =>
        req.id === id ? { ...req, status: "Declined" } : req
      )
    );
  };

  const statusColors = {
    Pending: "bg-yellow-50 text-yellow-800 border-yellow-200",
    Accepted: "bg-green-50 text-green-800 border-green-200",
    Declined: "bg-red-50 text-red-800 border-red-200",
  };

  const formatDateTime = (isoString) => {
    const date = new Date(isoString);
    const options = { month: "short", day: "numeric" };
    const dateStr = date.toLocaleDateString("en-US", options);
    let hours = date.getHours();
    const minutes = date.getMinutes().toString().padStart(2, "0");
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12;
    return `${dateStr} • ${hours}:${minutes} ${ampm}`;
  };

  return (
    <div className="p-6 space-y-8 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900">
        Credit Card Requests Received
      </h1>
      <p className="text-gray-600 text-sm mb-4">
        Review all incoming credit card requests, see their messages, and respond accordingly.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {receivedRequests.length > 0 ? (
          receivedRequests.map((req) => (
            <div
              key={req.id}
              className="bg-white p-6 rounded-2xl border border-gray-200 hover:shadow-lg transition-all duration-300"
            >
              {/* Header (now shows name + place instead of ID) */}
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{req.user}</h3>
                  <p className="text-sm text-gray-500">{req.place}</p>
                </div>
                <span
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${statusColors[req.status]}`}
                >
                  {req.status}
                </span>
              </div>

              {/* Date */}
              <div className="text-sm text-gray-500 mb-3">
                {formatDateTime(req.date)}
              </div>

              {/* Message */}
              <div className="bg-blue-50 border border-blue-100 rounded-xl p-3 mb-4">
                <p className="text-sm text-gray-700 italic">“{req.message}”</p>
              </div>

              {/* Amount */}
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 mb-4">
                <div className="text-sm text-gray-600 mb-1">Amount</div>
                <div className="text-2xl font-bold text-gray-900">
                  ₹{req.amount.toLocaleString()}
                </div>
              </div>

              {/* Buttons (unchanged) */}
              {req.status === "Pending" && (
                <div className="flex gap-3">
                  <button
                    onClick={() => handleAccept(req.id)}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-green-500 text-white rounded-xl hover:bg-green-600 transition-all"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Accept
                  </button>
                  <button
                    onClick={() => handleDecline(req.id)}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-all"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                    Decline
                  </button>
                </div>
              )}

              {req.status === "Accepted" && (
                <div className="flex flex-col gap-3">
                  <button className="flex items-center justify-center gap-2 py-2.5 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-all">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M8 10h.01M12 10h.01M16 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    Chat
                  </button>
                  <button className="flex items-center justify-center gap-2 py-2.5 bg-gray-800 text-white rounded-xl hover:bg-gray-900 transition-all">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M22 16.92V21a2 2 0 01-2.18 2A19.9 19.9 0 013 5.18 2 2 0 015 3h4.09a2 2 0 012 1.72l.46 3.27a2 2 0 01-.54 1.61l-1.27 1.27a16 16 0 006.59 6.59l1.27-1.27a2 2 0 011.61-.54l3.27.46A2 2 0 0122 16.92z"
                      />
                    </svg>
                    Call
                  </button>
                </div>
              )}

              {req.status === "Declined" && (
                <p className="text-center text-sm text-gray-500 mt-2">
                  You have declined this request
                </p>
              )}
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-16 text-gray-500">
            No credit card requests received yet.
          </div>
        )}
      </div>
    </div>
  );
};

export default RequestReceivedDetails;
