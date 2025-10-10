import React from "react";

const OngoingDealsHeader = () => {
  const dealTypes = ["Cash → Credit", "Credit → Cash", "UPI → Cash", "Cash → UPI"];
  const totalDeals = 18;

  return (
    <div className="w-full bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        {/* Header Left */}
        <div className="flex-1 min-w-0">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Ongoing Deals</h1>
          <p className="text-gray-600 text-sm leading-relaxed">
            Monitor all your active deals and track interactions with other users.
          </p>
        </div>

        {/* Stats Right */}
        <div className="flex flex-col sm:flex-row items-center gap-6">
          {/* Total Deals */}
          <div className="flex items-center gap-4 bg-blue-50 px-4 py-3 rounded-lg border border-blue-200">
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
              <p className="text-xl font-bold text-blue-600">{totalDeals}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 font-medium">Total</p>
              <p className="text-gray-900 font-semibold">Deals</p>
            </div>
          </div>

          {/* Deal Type Labels */}
          <div className="flex gap-2 flex-wrap">
            {dealTypes.map((type, idx) => (
              <span
                key={idx}
                className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium"
              >
                {type}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OngoingDealsHeader;
