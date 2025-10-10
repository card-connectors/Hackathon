import React from "react";

const ChatIcon = () => (
  <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
    <path
      d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10z"
      stroke="#2563eb"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const CallIcon = () => (
  <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
    <path
      d="M22 16.92V21a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07A19.78 19.78 0 0 1 3.07 8.63 19.86 19.86 0 0 1 0 2.18 2 2 0 0 1 2.18 0H6.11a2 2 0 0 1 2 1.72c.13.81.27 1.61.43 2.39a2 2 0 0 1-.45 1.82l-1.27 1.27a16.06 16.06 0 0 0 6.29 6.29l1.27-1.27a2 2 0 0 1 1.82-.45c.78.16 1.58.3 2.39.43A2 2 0 0 1 22 16.92z"
      stroke="#22c55e"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const CashToCreditList = () => {
  const stepsConfig = [
    { label: "Request", action: "Confirm Deal", color: "bg-blue-400" },
    { label: "Confirm Deal", action: "Hand Over Cash", color: "bg-indigo-400" },
    { label: "Bill Upload", action: "Mark Done", color: "bg-yellow-400" },
    { label: "Complete", action: null, color: "bg-green-400" },
  ];

  const deals = [
    { dealId: "CC-001", counterparty: "Rohan Sharma", amount: 7000, timeAgo: "1 hr ago", progress: 60 },
    { dealId: "CC-002", counterparty: "Anjali Mehra", amount: 4500, timeAgo: "2 hrs ago", progress: 80 },
    { dealId: "CC-003", counterparty: "Vikram Singh", amount: 3000, timeAgo: "3 hrs ago", progress: 40 },
  ];

  return deals.map((deal) => {
    const currentStep = Math.ceil((deal.progress / 100) * stepsConfig.length);
    const step = stepsConfig[currentStep - 1];
    const isComplete = currentStep === stepsConfig.length;

    return (
      <div
        key={deal.dealId}
        className="relative border rounded-xl p-5 shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1 bg-white mb-5"
      >
        {/* Badge */}
        <span className="absolute top-3 right-3 bg-indigo-100 text-indigo-800 text-xs px-3 py-1 rounded-full font-semibold shadow-sm">
          Credit Request
        </span>

        {/* Header */}
        <div className="flex justify-between items-center mb-3">
          <h3 className="font-bold text-lg text-gray-800">{deal.counterparty}</h3>
          <div className="flex gap-2">
            <button className="flex items-center gap-1 bg-blue-100 text-blue-700 px-3 py-1 rounded-full hover:bg-blue-200 shadow-sm transition">
              <ChatIcon />
              Chat
            </button>
            <button className="flex items-center gap-1 bg-green-100 text-green-700 px-3 py-1 rounded-full hover:bg-green-200 shadow-sm transition">
              <CallIcon />
              Call
            </button>
          </div>
        </div>

        {/* Deal Info */}
        <p className="text-gray-700 mb-1">
          Amount: <span className="font-semibold">₹{deal.amount}</span>
        </p>
        <p className="text-sm text-gray-500 mb-3">{deal.timeAgo}</p>

        {/* Step Indicators */}
        <div className="flex items-center justify-between mb-1">
          {stepsConfig.map((s, idx) => (
            <div key={idx} className="flex-1 flex flex-col items-center">
              <div
                className={`w-3 h-3 rounded-full mb-1 ${
                  idx + 1 <= currentStep ? s.color : "bg-gray-300"
                }`}
              ></div>
              <span className="text-xs text-gray-600">{s.label}</span>
            </div>
          ))}
        </div>

        {/* Progress Bar */}
        <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden mb-2 shadow-inner">
          <div
            className="h-4 bg-gradient-to-r from-green-400 via-yellow-400 to-red-400 flex items-center justify-center text-white text-xs font-semibold"
            style={{ width: `${deal.progress}%` }}
          >
            {deal.progress}%
          </div>
        </div>

        <div className="text-center mb-3 text-sm text-gray-700 font-medium">
          {isComplete ? (
            <span className="text-green-600 font-semibold">Deal Completed!</span>
          ) : (
            <>
              Step {currentStep} of {stepsConfig.length}:{" "}
              <span className="text-indigo-700 font-semibold">{step.label}</span>
            </>
          )}
        </div>

        {/* Action Buttons */}
        <div className="mt-2 flex flex-wrap gap-3 justify-center">
          <button
            disabled={step.action !== "Hand Over Cash"}
            className={`${
              step.action === "Hand Over Cash"
                ? "bg-yellow-100 text-yellow-700 hover:bg-yellow-200"
                : "bg-gray-100 text-gray-400 cursor-not-allowed"
            } px-4 py-2 rounded-full shadow-sm transition`}
          >
            Hand Over Cash
          </button>
          <button
            disabled={step.action !== "Confirm Deal"}
            className={`${
              step.action === "Confirm Deal"
                ? "bg-indigo-100 text-indigo-700 hover:bg-indigo-200"
                : "bg-gray-100 text-gray-400 cursor-not-allowed"
            } px-4 py-2 rounded-full shadow-sm transition`}
          >
            Confirm Deal
          </button>
          <button
            disabled={step.action !== "Mark Done"}
            className={`${
              step.action === "Mark Done"
                ? "bg-green-100 text-green-700 hover:bg-green-200"
                : "bg-gray-100 text-gray-400 cursor-not-allowed"
            } px-4 py-2 rounded-full shadow-sm transition`}
          >
            Mark Done
          </button>
        </div>

        {/* Next Step Instruction */}
        {!isComplete && step.action && (
          <div className="mt-3 text-center text-xs text-gray-500">
            Next action: <span className="font-semibold text-yellow-700">{step.action}</span>
          </div>
        )}
      </div>
    );
  });
};

export default CashToCreditList;
