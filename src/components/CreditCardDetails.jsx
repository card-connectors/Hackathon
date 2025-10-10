import React, { useState } from "react";

const CreditCardDetails = () => {
  const [hasCard, setHasCard] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [cardType, setCardType] = useState("");
  const [bankName, setBankName] = useState("");
  const [offeredAmt, setOfferedAmt] = useState("");
  const [savedCard, setSavedCard] = useState(null); // store card info

  const handleSave = () => {
    if (!cardType || !bankName || !offeredAmt) return;

    const cardData = {
      cardType,
      bankName,
      offeredAmt,
    };

    setSavedCard(cardData);
    setHasCard(true);
    setShowForm(false);
  };

  const resetForm = () => {
    setCardType("");
    setBankName("");
    setOfferedAmt("");
  };

  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Credit Card Details</h2>

      {/* STEP 1: Ask if user has a card */}
      {!hasCard && !showForm && (
        <div className="text-center py-6">
          <p className="text-gray-600 mb-4">Do you have a credit card to add?</p>
          <button
            onClick={() => setShowForm(true)}
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-all"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Card
          </button>
        </div>
      )}

      {/* STEP 2: Form */}
      {showForm && !hasCard && (
        <div className="space-y-4 animate-fadeIn">
          {/* Card Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Card Type</label>
            <select
              value={cardType}
              onChange={(e) => setCardType(e.target.value)}
              className="w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select Card Type</option>
              <option value="Visa">Visa</option>
              <option value="MasterCard">MasterCard</option>
              <option value="American Express">American Express</option>
              <option value="Rupay">Rupay</option>
            </select>
          </div>

          {/* Bank Name Dropdown */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Bank Name</label>
            <select
              value={bankName}
              onChange={(e) => setBankName(e.target.value)}
              className="w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select Bank</option>
              <option value="HDFC Bank">HDFC Bank</option>
              <option value="ICICI Bank">ICICI Bank</option>
              <option value="Axis Bank">Axis Bank</option>
              <option value="SBI">State Bank of India (SBI)</option>
              <option value="Kotak Mahindra Bank">Kotak Mahindra Bank</option>
              <option value="IndusInd Bank">IndusInd Bank</option>
              <option value="Yes Bank">Yes Bank</option>
              <option value="Bank of Baroda">Bank of Baroda</option>
              <option value="Canara Bank">Canara Bank</option>
              <option value="Federal Bank">Federal Bank</option>
            </select>
          </div>

          {/* Offered Amount */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Offered Amount</label>
            <input
              type="number"
              value={offeredAmt}
              onChange={(e) => setOfferedAmt(e.target.value)}
              className="w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter amount in ₹"
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            <button
              onClick={handleSave}
              className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition-all"
            >
              Save Card Details
            </button>
            <button
              onClick={() => {
                setShowForm(false);
                resetForm();
              }}
              className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-300 transition-all"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: Saved Card View */}
      {hasCard && savedCard && (
        <div className="space-y-4 animate-fadeIn">
          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-xl">
            <p className="text-gray-700">
              <strong>Card Type:</strong> {savedCard.cardType}
            </p>
            <p className="text-gray-700">
              <strong>Bank Name:</strong> {savedCard.bankName}
            </p>
            <p className="text-gray-700">
              <strong>Offered Amount:</strong> ₹{parseFloat(savedCard.offeredAmt).toLocaleString()}
            </p>
          </div>

          <button
            onClick={() => {
              setHasCard(false);
              setShowForm(true);
              resetForm();
            }}
            className="bg-yellow-500 text-white px-4 py-2 rounded-xl hover:bg-yellow-600 transition-all"
          >
            Edit Card
          </button>
        </div>
      )}
    </div>
  );
};

export default CreditCardDetails;
