import React, { useState } from "react";

const HelpAndSupport = () => {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-12">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-2xl mb-2">
          <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-blue-700 bg-clip-text text-transparent">
          Help & Support
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Need help using <span className="font-semibold text-blue-600">CreDate</span>? 
          Find answers, report issues, or reach out to our support team below.
        </p>
      </div>

      {/* Search Section */}
      <div className="flex justify-center relative">
        <div className="w-full md:w-3/4 relative">
          <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search help topics..."
            className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-200 shadow-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-all duration-200 bg-white/80 backdrop-blur-sm"
          />
        </div>
      </div>

      {/* FAQ Section */}
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-2 h-8 bg-blue-600 rounded-full"></div>
          <h2 className="text-2xl font-bold text-gray-900">Frequently Asked Questions</h2>
        </div>
        <div className="grid gap-4">
          {[
            {
              q: "How do I send or receive a request?",
              a: "Navigate to the 'Requests' section in your dashboard. To send a request, click the 'Send Request' button, choose the recipient, set the amount, and add a note explaining your request. To receive requests, check the 'Requests Received' tab where you can view incoming requests. You can accept, decline, or message the sender for clarification before confirming any deal."
            },
            {
              q: "How do I add my credit card details?",
              a: "Go to your profile and open 'Credit Card Details.' Click the '+' icon to add a new card. Select your card type, choose your bank from the dropdown, and enter the offered amount range. Make sure the details are accurate, as they will be used by others to share expenses securely. You can edit or remove cards anytime from the same section."
            },
            {
              q: "How do I offer cash exchange?",
              a: "To offer cash, go to the 'Cash Provider' section on the home page. Select whether you want to provide or receive cash, enter the amount, preferred locations, and timing. Once your offer is live, users looking for cash exchange can send you requests. Always confirm transactions through the app to ensure safety, and mark them as 'Done' after completing the exchange."
            },
            {
              q: "Can I cancel or decline a request?",
              a: "Yes, you can cancel or decline any request that hasn't been confirmed yet. Go to the 'Requests Received' section and click 'Decline' if you cannot fulfill it. For accepted deals, both parties need to confirm completion before it can be marked 'Done.' Declining requests promptly helps maintain trust and transparency on the platform."
            }
          ].map((item, index) => (
            <div
              key={index}
              className="group bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:border-blue-200"
            >
              <details className="group">
                <summary className="flex justify-between items-center cursor-pointer list-none">
                  <span className="font-semibold text-gray-900 text-lg group-hover:text-blue-600 transition-colors">
                    {item.q}
                  </span>
                  <svg className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <p className="text-gray-600 mt-4 text-base leading-relaxed pl-2 border-l-4 border-blue-200 bg-blue-50/50 p-4 rounded-r-lg">
                  {item.a}
                </p>
              </details>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Support Section */}
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-2 h-8 bg-blue-600 rounded-full"></div>
          <h2 className="text-2xl font-bold text-gray-900">Contact Support</h2>
        </div>
        <div className="bg-gradient-to-br from-white to-blue-50 border border-blue-100 rounded-3xl shadow-xl p-8 space-y-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <p className="text-gray-600 text-lg leading-relaxed">
                If you didn't find your answer, you can contact our support team directly. 
                We typically respond within 24 hours.
              </p>
            </div>
          </div>
          
          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">Your Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-all duration-200 bg-white/50"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">Email Address</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-all duration-200 bg-white/50"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">Message</label>
              <textarea
                rows="5"
                placeholder="Describe your issue or question in detail..."
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-all duration-200 bg-white/50 resize-none"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>

      {/* Footer Note */}
      <div className="text-center pt-8 border-t border-gray-200">
        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} CreDate • All rights reserved
        </p>
        <p className="text-gray-400 text-xs mt-2">
          We're here to help you succeed
        </p>
      </div>
    </div>
  );
};

export default HelpAndSupport;