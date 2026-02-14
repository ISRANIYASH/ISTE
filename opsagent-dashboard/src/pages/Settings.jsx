import { useState } from "react";

export default function Settings() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className="max-w-xl mx-auto bg-white p-8 rounded-2xl shadow-md">
      <h2 className="text-2xl font-bold mb-6">Settings</h2>

      <div className="space-y-6">
        {/* Notifications */}
        <div className="flex justify-between items-center">
          <div>
            <p className="font-medium">Notifications</p>
            <p className="text-sm text-gray-500">
              Get alerts for low stock and payments
            </p>
          </div>
          <input
            type="checkbox"
            checked={notifications}
            onChange={() => setNotifications(!notifications)}
            className="w-5 h-5"
          />
        </div>

        {/* Dark Mode */}
        <div className="flex justify-between items-center">
          <div>
            <p className="font-medium">Dark Mode</p>
            <p className="text-sm text-gray-500">
              Enable dark theme (UI only)
            </p>
          </div>
          <input
            type="checkbox"
            checked={darkMode}
            onChange={() => setDarkMode(!darkMode)}
            className="w-5 h-5"
          />
        </div>

        {/* Account */}
        <div>
          <p className="font-medium mb-2">Account</p>
          <button className="w-full border px-4 py-2 rounded-lg mb-2 hover:bg-gray-100">
            Change Password
          </button>
          <button className="w-full border px-4 py-2 rounded-lg text-red-600 hover:bg-red-50">
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
