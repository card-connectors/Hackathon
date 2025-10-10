import React, { useState } from "react";

const PastDealsCards = () => {
  const pastDealsData = [
    {
      id: "TXN-001",
      counterparty: "Rohan",
      amount: 7000,
      type: "Cash → Credit",
      timeAgo: "2 hrs ago",
      ratingReceived: 5,
      ratingGiven: 0,
    },
    {
      id: "TXN-002",
      counterparty: "Anjali ",
      amount: 4500,
      type: "Credit → Cash",
      timeAgo: "3 hrs ago",
      ratingReceived: 4,
      ratingGiven: 0,
    },
    {
      id: "TXN-003",
      counterparty: "Vikram Deva",
      amount: 3000,
      type: "UPI → Cash",
      timeAgo: "5 hrs ago",
      ratingReceived: 3,
      ratingGiven: 0,
    },
    {
      id: "TXN-004",
      counterparty: "Sonia",
      amount: 6000,
      type: "Cash → UPI",
      timeAgo: "1 day ago",
      ratingReceived: 5,
      ratingGiven: 0,
    },
  ];

  const [deals, setDeals] = useState(pastDealsData);
  const [hoverRating, setHoverRating] = useState({});

  const getFriendlyDescription = (type) => {
    switch (type) {
      case "Cash → Credit":
        return "Credit Purchased";
      case "Credit → Cash":
        return "Cash from Card";
      case "UPI → Cash":
        return "UPI Converted to Cash";
      case "Cash → UPI":
        return "Cash to Wallet";
      default:
        return type;
    }
  };

  const handleRate = (dealId, rating) => {
    setDeals((prev) =>
      prev.map((deal) =>
        deal.id === dealId ? { ...deal, ratingGiven: rating } : deal
      )
    );
  };

  const renderStars = (rating, dealId, editable = false) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <svg
          key={i}
          className={`w-6 h-6 cursor-${editable ? "pointer" : "default"} transition-colors duration-200 ease-in-out ${
            i <= (editable ? hoverRating[dealId] || deals.find(d => d.id === dealId).ratingGiven : rating)
              ? "text-yellow-400"
              : "text-gray-300"
          }`}
          fill="currentColor"
          viewBox="0 0 20 20"
          onMouseEnter={() =>
            editable && setHoverRating((prev) => ({ ...prev, [dealId]: i }))
          }
          onMouseLeave={() =>
            editable && setHoverRating((prev) => ({ ...prev, [dealId]: 0 }))
          }
          onClick={() => editable && handleRate(dealId, i)}
          role={editable ? "button" : undefined}
          aria-label={`${i} Star`}
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.946a1 1 0 00.95.69h4.15c.969 0 1.371 1.24.588 1.81l-3.36 2.44a1 1 0 00-.364 1.118l1.286 3.945c.3.922-.755 1.688-1.538 1.118l-3.36-2.44a1 1 0 00-1.175 0l-3.36 2.44c-.783.57-1.838-.196-1.538-1.118l1.286-3.945a1 1 0 00-.364-1.118L2.034 9.373c-.783-.57-.38-1.81.588-1.81h4.15a1 1 0 00.95-.69l1.286-3.946z" />
        </svg>
      );
    }
    return stars;
  };

  return (
    <div className="p-4 bg-gray-50 min-h-screen">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {deals.map((deal) => (
          <div
            key={deal.id}
            className="relative bg-white rounded-3xl p-7 shadow-md hover:shadow-2xl transform hover:-translate-y-1 transition-all border border-gray-300 flex flex-col justify-between"
          >
            {/* Card content */}
            <div>
              <h3 className="font-bold text-2xl text-gray-900 mb-4">{deal.counterparty}</h3>
              <p className="text-xl font-semibold mb-3 text-indigo-600">
                ₹{deal.amount.toLocaleString()}
              </p>
              <p className="text-gray-600 mb-5 text-lg font-medium">{getFriendlyDescription(deal.type)}</p>
              <div className="flex items-center gap-3 mb-3">
                <span className="text-gray-500 text-sm font-medium">They rated you:</span>
                <div className="flex">{renderStars(deal.ratingReceived, deal.id, false)}</div>
              </div>
            </div>

            {/* Footer - Your rating */}
            <div className="mt-5 border-t pt-4 flex items-center gap-3">
              <span className="text-gray-600 text-sm font-medium">Your rating:</span>
              <div className="flex">{renderStars(deal.ratingGiven, deal.id, true)}</div>
            </div>

            <p className="text-xs text-gray-400 mt-4 italic">{deal.timeAgo}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PastDealsCards;
