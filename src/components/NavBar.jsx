import Logo from '../assets/navlogo.png'; 
import React, { useState, useRef, useEffect } from "react";
import { Link, Navigate, useNavigate } from 'react-router-dom';
const NavBar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchSuggestions, setSearchSuggestions] = useState([]);


const Navigate = useNavigate();

  const notificationsRef = useRef(null);
  const profileRef = useRef(null);
  const mobileMenuRef = useRef(null);

  const notifications = [
    {
      id: 1,
      text: "New deal matched to your profile",
      read: false,
      time: "2h ago",
    },
    {
      id: 2,
      text: "Payment received for Deal #123",
      read: true,
      time: "1d ago",
    },
    {
      id: 3,
      text: "Credit limit increased on your card",
      read: false,
      time: "3h ago",
    },
  ];

  const searchSuggestionsList = [
    "Cashback deals in Chennai",
    "Credit card offers",
    "Shopping discounts",
    "Travel rewards",
    "Dining cash deals",
    "Fuel cashback",
    "Online shopping offers",
  ];

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        notificationsRef.current &&
        !notificationsRef.current.contains(event.target)
      ) {
        setNotificationsOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
      if (
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target)
      ) {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearchChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (query.length > 0) {
      const filtered = searchSuggestionsList.filter((suggestion) =>
        suggestion.toLowerCase().includes(query.toLowerCase())
      );
      setSearchSuggestions(filtered);
    } else {
      setSearchSuggestions([]);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setSearchQuery(suggestion);
    setSearchSuggestions([]);
  };

  const unreadNotificationsCount = notifications.filter((n) => !n.read).length;

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200 px-6 h-16 flex items-center justify-between relative z-50">
      {/* Left Section - Logo + Location */}
      <div className="flex items-center gap-8 flex-1">
        <div className="flex items-center gap-3 text-black font-bold text-xl no-underline transition-opacity hover:opacity-80">
                  <img src={Logo} alt="Logo Image" width="125px"/>
        </div>


        <div className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full cursor-pointer transition-colors text-sm font-medium border border-gray-300 hover:bg-gray-50 hover:border-black">
          <svg
            className="text-gray-600"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2ZM12 11.5C10.62 11.5 9.5 10.38 9.5 9C9.5 7.62 10.62 6.5 12 6.5C13.38 6.5 14.5 7.62 14.5 9C14.5 10.38 13.38 11.5 12 11.5Z"
              fill="currentColor"
            />
          </svg>
          <span>K.K Nagar, Chennai</span>
        </div>
      </div>

      {/* Center Section - Search Bar */}
      <div className="flex-1 max-w-2xl mx-8 relative hidden md:block">
        <div className="relative w-full">
          <svg
            className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-600"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M15.5 14H14.71L14.43 13.73C15.41 12.59 16 11.11 16 9.5C16 5.91 13.09 3 9.5 3C5.91 3 3 5.91 3 9.5C3 13.09 5.91 16 9.5 16C11.11 16 12.59 15.41 13.73 14.43L14 14.71V15.5L19 20.49L20.49 19L15.5 14ZM9.5 14C7.01 14 5 11.99 5 9.5C5 7.01 7.01 5 9.5 5C11.99 5 14 7.01 14 9.5C14 11.99 11.99 14 9.5 14Z"
              fill="currentColor"
            />
          </svg>
          <input
            type="text"
            className="w-full px-12 py-3 border border-gray-300 rounded-full bg-white text-sm transition-all outline-none text-black placeholder-gray-600 focus:border-black focus:ring-2 focus:ring-black focus:ring-opacity-20"
            placeholder="Search deals, requests..."
            value={searchQuery}
            onChange={handleSearchChange}
          />

          {searchSuggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 bg-white border border-gray-300 rounded-lg mt-2 shadow-lg z-50 max-h-48 overflow-y-auto">
              {searchSuggestions.map((suggestion, index) => (
                <div
                  key={index}
                  className="px-4 py-3 cursor-pointer transition-colors text-sm border-b border-gray-200 text-black hover:bg-gray-50 last:border-b-0"
                  onClick={() => handleSuggestionClick(suggestion)}
                >
                  {suggestion}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Right Section - Icons + Mobile Menu */}
      <div className="flex items-center gap-4 flex-1 justify-end">
        {/* Home */}

        <Link
          to="/"
          className="w-11 h-11 flex items-center justify-center border-none bg-transparent rounded-full cursor-pointer transition-all relative text-black hover:bg-gray-100 hover:scale-105"
        >
          <svg
            className="text-black"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12 3.25L3 10.25V20a1 1 0 0 0 1 1h5v-6h6v6h5a1 1 0 0 0 1-1V10.25L12 3.25z"
              fill="currentColor"
            />
          </svg>
        </Link>

        {/* Notifications */}
        <div className="relative" ref={notificationsRef}>
          <button
            className="w-11 h-11 flex items-center justify-center border-none bg-transparent rounded-full cursor-pointer transition-all relative text-black hover:bg-gray-100 hover:scale-105"
            onClick={() => setNotificationsOpen(!notificationsOpen)}
          >
            <svg
              className="text-black"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 22C13.1 22 14 21.1 14 20H10C10 21.1 10.9 22 12 22ZM18 16V11C18 7.93 16.37 5.36 13.5 4.68V4C13.5 3.17 12.83 2.5 12 2.5C11.17 2.5 10.5 3.17 10.5 4V4.68C7.64 5.36 6 7.92 6 11V16L4 18V19H20V18L18 16Z"
                fill="currentColor"
              />
            </svg>
            {unreadNotificationsCount > 0 && (
              <span className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-4 h-4 text-xs flex items-center justify-center font-semibold">
                {unreadNotificationsCount}
              </span>
            )}
          </button>

          {notificationsOpen && (
            <div className="absolute top-full right-0 bg-white border border-gray-300 rounded-lg shadow-lg mt-2 min-w-80 z-50 animate-fadeIn">
              <div className="px-4 py-4 border-b border-gray-300 flex justify-between items-center">
                <h3 className="text-base font-semibold text-black">
                  Notifications
                </h3>
                <span className="text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded-full">
                  {unreadNotificationsCount} unread
                </span>
              </div>
              <div className="py-2 max-h-72 overflow-y-auto">
                {notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`px-4 py-3 border-b border-gray-300 transition-colors cursor-pointer hover:bg-gray-50 last:border-b-0 ${!notification.read
                      ? "bg-gray-50 border-l-4 border-l-blue-500"
                      : ""
                      }`}
                  >
                    <div className="text-sm mb-1 text-black">
                      {notification.text}
                    </div>
                    <div className="text-xs text-gray-600">
                      {notification.time}
                    </div>
                  </div>
                ))}
              </div>
              <div className="px-4 py-3 border-t border-gray-300">
                <button className="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded text-sm cursor-pointer transition-colors text-black hover:bg-gray-200">
                  View All Notifications
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Profile */}
        <div className="relative" ref={profileRef}>
          <button
            className="w-11 h-11 flex items-center justify-center border-none bg-transparent rounded-full cursor-pointer transition-all text-black hover:bg-gray-100 hover:scale-105"
            onClick={() => setProfileOpen(!profileOpen)}
          >
            <svg
              className="text-black"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 12C14.21 12 16 10.21 16 8C16 5.79 14.21 4 12 4C9.79 4 8 5.79 8 8C8 10.21 9.79 12 12 12ZM12 14C9.33 14 4 15.34 4 18V20H20V18C20 15.34 14.67 14 12 14Z"
                fill="currentColor"
              />
            </svg>
          </button>

          {profileOpen && (
            <div className="absolute top-full right-0 bg-white border border-gray-300 rounded-lg shadow-lg mt-2 min-w-64 z-50 animate-fadeIn">
              <p className="text-2xl text-center p-2 mt-3 border-b-2 border-gray-300">Hello User!</p>
              <div>
                {!isLoggedIn ? (
                  <div className="px-4 py-4 space-y-2">
                    <button className="w-full px-4 py-2 text-left text-white bg-black hover:bg-gray-800 rounded cursor-pointer"
                      onClick={() => Navigate("/login")}>
                      Sign In
                    </button>
                    <button className="w-full px-4 py-2 text-left text-black hover:bg-gray-100 rounded"
                    onClick={() => Navigate("/register")}>
                      Sign Up
                    </button>
                  </div>
                ) : (
                  <div className="px-4 py-4 space-y-2">
                    <button className="w-full px-4 py-2 text-left text-black hover:bg-gray-100 rounded">
                      My Profile
                    </button>
                    <button className="w-full px-4 py-2 text-left text-black hover:bg-gray-100 rounded">
                      Logout
                    </button>
                  </div>
                )}
              </div>

            </div>
          )}
        </div>

        {/* Mobile Hamburger */}
        <div className="relative">
          <button
            className="w-11 h-11 flex items-center justify-center border-none bg-transparent rounded-full cursor-pointer transition-all text-black hover:bg-gray-100 hover:scale-105"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg
              className="text-black"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M3 18H21V16H3V18ZM3 13H21V11H3V13ZM3 6V8H21V6H3Z"
                fill="currentColor"
              />
            </svg>
          </button>

          {/* Mobile Side Menu */}
          {mobileMenuOpen && (
            <>
              <div
                className="fixed inset-0 backdrop-blur-sm bg-black/50 z-40"
                onClick={() => setMobileMenuOpen(false)}
              />
              <div
                className="fixed top-0 right-0 bottom-0 w-72 bg-white z-50 animate-slideInRight flex flex-col border-l border-gray-300"
                ref={mobileMenuRef}
              >
                <div className="flex items-center justify-between px-6 py-5 border-b border-gray-300">
                  <h3 className="text-xl font-semibold text-black">Menu</h3>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-bold p-2 rounded hover:bg-gray-100"
                  >
                    ✕
                  </button>
                </div>
                <div className="flex-1 py-5 overflow-y-auto flex flex-col gap-1">
                  <Link to="/request-sent" className="w-full px-6 py-3 text-left hover:bg-gray-100" onClick={() => setMobileMenuOpen(false)}>
                    Request Sent
                  </Link>
                  <Link to="/request-received" className="w-full px-6 py-3 text-left hover:bg-gray-100" onClick={() => setMobileMenuOpen(false)}>
                    Request Received
                  </Link>
                  <Link to="/history" className="w-full px-6 py-3 text-left hover:bg-gray-100" onClick={() => setMobileMenuOpen(false)}>
                    Past Deals
                  </Link>
                  <Link to="messages" className="w-full px-6 py-3 text-left hover:bg-gray-100" onClick={() => setMobileMenuOpen(false)}>
                    Messages
                  </Link>
                  <div className="mt-auto flex flex-col border-t border-gray-300">
                    <Link to="/settings" className="w-full px-6 py-3 text-left hover:bg-gray-100" onClick={() => setMobileMenuOpen(false)}>
                      Settings
                    </Link>
                    <Link to="/help-and-support" className="w-full px-6 py-3 text-left hover:bg-gray-100" onClick={() => setMobileMenuOpen(false)}>
                      Help & Support
                    </Link>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>


    </nav>
  );
};

export default NavBar;