import React, { useState } from 'react';
import UpiRequestsSlider from './UpiRequestsSlider';
import UpiCashProvider from './UpiCashProvider';

const UpiToggleComponent = () => {
    const [isCashProviderMode, setIsCashProviderMode] = useState(false);

    // Search Icon for Find Providers
    const SearchIcon = ({ className = "w-6 h-6" }) => (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1110.5 3a7.5 7.5 0 016.15 13.65z" />
        </svg>
    );

    // Simple Money Note Icon
    const CashIcon = ({ className = "w-6 h-6" }) => (
       <svg
    className={className}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  ><rect x="2" y="7" width="20" height="10" rx="2"/>
<circle cx="12" cy="12" r="3"/>
  </svg>
    );


    const ToggleSwitch = () => (
        <div
            className="relative w-32 h-16 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full p-2 cursor-pointer transition-all duration-500 hover:shadow-xl border-2 border-gray-200 hover:border-blue-200"
            onClick={() => setIsCashProviderMode(!isCashProviderMode)}
        >
            {/* Background gradient */}
            <div className={`absolute inset-0 rounded-full transition-all duration-500 ${isCashProviderMode
                    ? 'bg-gradient-to-r from-green-400 to-emerald-500'
                    : 'bg-gradient-to-r from-blue-400 to-purple-500'
                }`}></div>

            {/* Toggle Knob */}
            <div className={`
        absolute top-2 w-12 h-12 bg-white rounded-full shadow-2xl transform transition-all duration-500
        ${isCashProviderMode ? 'translate-x-16' : 'translate-x-0'}
        flex items-center justify-center
        hover:scale-110
      `}>
                {isCashProviderMode ? <CashIcon className="w-6 h-6 text-green-500" /> : <SearchIcon className="w-6 h-6 text-blue-500" />}
            </div>
        </div>
    );

    return (
        <div className="mx-auto p-6">
            <div className="text-center mb-10">
                <h1 className="text-4xl font-bold text-gray-800 mb-4">UPI Cash Exchange</h1>
                <p className="text-gray-600 text-lg">Choose your mode to get started</p>
            </div>





<div className="flex items-center justify-center gap-x-24 mb-10">
  {/* Find Providers Card */}
  <div
    onClick={() => setIsCashProviderMode(false)}
    className={`cursor-pointer flex flex-col items-center gap-1 transition-all duration-300 ${
      !isCashProviderMode ? 'text-blue-600 scale-110' : 'text-gray-400 scale-100'
    }`}
  >
    <div
      className={`p-3 rounded-full transition-all duration-300 ${
        !isCashProviderMode ? 'bg-blue-100' : 'bg-gray-100'
      }`}
    >
      <SearchIcon className="w-8 h-8" />
    </div>
    <span className="font-semibold text-lg">Find Providers</span>
    <p className="text-sm text-gray-500 text-center max-w-32">
      Browse available cash providers
    </p>
  </div>

  {/* Become Provider Card */}
  <div
    onClick={() => setIsCashProviderMode(true)}
    className={`cursor-pointer flex flex-col items-center gap-1 transition-all duration-300 ${
      isCashProviderMode ? 'text-green-600 scale-110' : 'text-gray-400 scale-100'
    }`}
  >
    <div
      className={`p-3 rounded-full transition-all duration-300 ${
        isCashProviderMode ? 'bg-green-100' : 'bg-gray-100'
      }`}
    >
      <CashIcon className="w-8 h-8" />
    </div>
    <span className="font-semibold text-lg">Become Provider</span>
    <p className="text-sm text-gray-500 text-center max-w-32">
      Offer your exchange services
    </p>
  </div>
</div>






            {/* Main Content */}
            <div className="bg-gray-50 rounded-2xl shadow-xl border border-gray-200 ">
                {!isCashProviderMode ? (
                    <UpiRequestsSlider />
                ) : (
                    <UpiCashProvider />
                )}
            </div>
        </div>
    );
};

export default UpiToggleComponent;
