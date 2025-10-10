import React, { useState } from "react";

const PersonalInfo = () => {
  const [profilePic, setProfilePic] = useState("/profile/card_user6.jpg");
  const [fullName, setFullName] = useState("Kaviya Sri");
  const [email, setEmail] = useState("kaviya@gmail.com");
  const [phone, setPhone] = useState("+91 9876543210");

  const handleProfilePicChange = (e) => {
    const file = e.target.files[0];
    if (file) setProfilePic(URL.createObjectURL(file));
  };

  const handleSave = () => {
    // alert("Personal info saved!");
  };

  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Personal Info</h2>

      {/* Profile Picture */}
      <div className="flex items-center gap-4">
        <img
          src={
            profilePic || "https://via.placeholder.com/80x80.png?text=Profile"
          }
          alt="Profile"
          className="w-20 h-20 rounded-full object-cover border border-gray-300"
        />
        <div>
          <label className="cursor-pointer bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-xl text-sm font-medium transition">
            Change Photo
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleProfilePicChange}
            />
          </label>
        </div>
      </div>

      {/* Full Name */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Full Name
        </label>
        <input
          type="text"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          className="w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Email (optional)
        </label>
        <input
          type="email"
          readOnly
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-2 rounded-xl bg-gray-100 text-gray-500 cursor-not-allowed"
        />
      </div>

      {/* Phone Number */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Phone Number
        </label>
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Save Button */}
      <button
        onClick={handleSave}
        className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition-all"
      >
        Save Changes
      </button>
    </div>
  );
};

export default PersonalInfo;
