import React, { useEffect, useState } from "react";
import {
  Bars3Icon,
  BellIcon,
  UserCircleIcon,
} from "@heroicons/react/24/outline";
import { useNavigate } from "react-router-dom";

export default function Navbar({ setSidebarOpen }) {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [showProfile, setShowProfile] = useState(false);

  useEffect(() => {
    setUser(JSON.parse(localStorage.getItem("user")));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="flex items-center justify-between px-4 sm:px-6 py-4 bg-bg-card shadow-soft">
      {/* Left */}
      <div className="flex items-center gap-3">
        {/* Hamburger (mobile) */}
        <button
          className="md:hidden"
          onClick={() => setSidebarOpen(true)}
        >
          <Bars3Icon className="h-6 w-6 text-white" />
        </button>

        <h1
          className="text-lg sm:text-xl font-bold cursor-pointer"
          onClick={() => navigate("/")}
        >
          My SaaS Dashboard
        </h1>
      </div>

      {/* Right */}
      <div className="relative flex items-center gap-3">
        <BellIcon className="h-6 w-6 text-text-muted" />

        <button onClick={() => setShowProfile(!showProfile)}>
          <UserCircleIcon className="h-8 w-8 text-text-muted" />
        </button>

        {showProfile && (
          <div className="absolute right-0 top-12 w-56 bg-bg-card rounded-lg shadow-soft p-4">
            <p className="text-white font-semibold">
              {user?.name || "User"}
            </p>
            <p className="text-sm text-text-muted">
              {user?.email}
            </p>

            <div className="border-t border-white/10 mt-3 pt-3 space-y-2">
              <button
                onClick={() => navigate("/settings")}
                className="block w-full text-left text-sm hover:text-white"
              >
                ⚙️ Settings
              </button>
              <button
                onClick={handleLogout}
                className="block w-full text-left text-sm text-red-400"
              >
                🚪 Logout
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
