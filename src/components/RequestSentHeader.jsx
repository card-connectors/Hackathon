import React from "react";

const RequestSentHeader = () => {
  const totalRequests = 25;

  const stats = [
    {
      label: "Pending",
      value: 8,
      color: "yellow",
      icon: (
        <svg
          className="w-6 h-6 text-yellow-500"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 8v4l3 3M12 2a10 10 0 1010 10A10 10 0 0012 2z"
          />
        </svg>
      ),
    },
    {
      label: "Completed",
      value: 15,
      color: "green",
      icon: (
        <svg
          className="w-6 h-6 text-green-500"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      ),
    },
    {
      label: "Rejected",
      value: 2,
      color: "red",
      icon: (
        <svg
          className="w-6 h-6 text-red-500"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      ),
    },
  ];

  return (
    <div className="w-full bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        {/* Header Left */}
        <div className="flex-1 min-w-0">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Requests Sent
          </h1>
          <p className="text-gray-600 text-sm leading-relaxed">
            Monitor and analyze all the requests you've initiated along with their current statuses.
          </p>
        </div>

        {/* Stats Right */}
        <div className="flex flex-col sm:flex-row items-center gap-6">
          {/* Total Requests */}
          <div className="flex items-center gap-4 bg-blue-50 px-4 py-3 rounded-lg border border-blue-200">
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
              <p className="text-xl font-bold text-blue-600">{totalRequests}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 font-medium">Total</p>
              <p className="text-gray-900 font-semibold">Requests</p>
            </div>
          </div>

          {/* Other Stats */}
          <div className="flex gap-4">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className={`flex items-center gap-3 bg-${stat.color}-50 px-4 py-3 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer min-w-[120px]`}
              >
                <div className={`p-2 rounded-lg`}>
                  {stat.icon}
                </div>
                <div>
                  <p className={`text-lg font-bold`}>{stat.value}</p>
                  <p className="text-xs text-gray-600 font-medium">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RequestSentHeader;