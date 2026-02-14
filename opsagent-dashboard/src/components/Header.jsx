import { useState, useEffect } from "react";

export default function Header({ onProfileClick, onSettingsClick }) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [avatar, setAvatar] = useState(null);

  const notifications = [
    "Bread stock is low",
    "Milk sales increased today",
    "2 payments are overdue",
  ];

  useEffect(() => {
    const savedAvatar = localStorage.getItem("profile_avatar");
    if (savedAvatar) setAvatar(savedAvatar);
  }, []);

  const handleLogout = () => {
    alert("Logged out (demo)");
    // For demo: just reload
    window.location.reload();
  };

  return (
    <div className="flex justify-between items-center mb-8 relative">
      <h1 className="text-3xl font-bold text-green-600">OpsAgent</h1>

      <div className="flex items-center gap-4">
        {/* Notification Bell */}
        <div className="relative">
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="text-2xl relative"
          >
            🔔
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
              {notifications.length}
            </span>
          </button>

          {notifOpen && (
            <div className="absolute right-0 mt-2 w-64 bg-white shadow-xl rounded-xl p-4 z-50">
              <h4 className="font-semibold mb-2">Notifications</h4>
              <ul className="space-y-2 text-sm">
                {notifications.map((note, i) => (
                  <li key={i} className="border-b pb-1">
                    {note}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="bg-green-100 text-green-600 px-4 py-1 rounded-full text-sm">
          Hi, welcome back!
        </div>

        {/* Profile Avatar */}
        <div
          onClick={onProfileClick}
          className="w-10 h-10 rounded-full cursor-pointer overflow-hidden bg-gray-300 flex items-center justify-center"
          title="Go to Profile"
        >
          {avatar ? (
            <img src={avatar} alt="avatar" className="w-full h-full object-cover" />
          ) : (
            <span>👤</span>
          )}
        </div>

        {/* Three Dots Menu */}
        <div className="relative">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-2xl px-2"
            title="More options"
          >
            ⋮
          </button>

          {menuOpen && (
            <div className="absolute right-0 mt-2 w-40 bg-white shadow-lg rounded-lg overflow-hidden z-50">
              <button
                onClick={() => {
                  setMenuOpen(false);
                  onProfileClick();
                }}
                className="w-full text-left px-4 py-2 hover:bg-gray-100"
              >
                Edit Profile
              </button>
              <button
                onClick={() => {
                  setMenuOpen(false);
                  onSettingsClick();
                }}
                className="w-full text-left px-4 py-2 hover:bg-gray-100"
              >
                Settings
              </button>
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
