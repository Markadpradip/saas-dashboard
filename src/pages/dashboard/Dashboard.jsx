import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import LogoutButton from "../../components/auth/LogoutButton";
import { AuthContext } from "../../context/AuthContext";

export default function Dashboard() {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  return (
    <div className="p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">
            Welcome, {user?.name || "User"} 👋
          </h1>
          <p className="text-gray-400 mt-1 text-sm sm:text-base break-all">
            You are logged in with {user?.email}
          </p>
        </div>

        <LogoutButton />
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <div className="bg-bg-card p-5 sm:p-6 rounded-xl shadow-soft">
          <h2 className="text-sm sm:text-lg font-semibold text-white">
            Total Users
          </h2>
          <p className="text-2xl sm:text-3xl font-bold text-primary mt-2">
            128
          </p>
        </div>

        <div className="bg-bg-card p-5 sm:p-6 rounded-xl shadow-soft">
          <h2 className="text-sm sm:text-lg font-semibold text-white">
            Active Sessions
          </h2>
          <p className="text-2xl sm:text-3xl font-bold text-green-400 mt-2">
            24
          </p>
        </div>

        <div className="bg-bg-card p-5 sm:p-6 rounded-xl shadow-soft">
          <h2 className="text-sm sm:text-lg font-semibold text-white">
            Revenue
          </h2>
          <p className="text-2xl sm:text-3xl font-bold text-yellow-400 mt-2">
            ₹12,500
          </p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-bg-card p-5 sm:p-6 rounded-xl shadow-soft">
        <h2 className="text-lg sm:text-xl font-semibold text-white mb-4">
          Quick Actions
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
          <button
            onClick={() => navigate("/users")}
            className="w-full px-4 py-2 rounded-lg bg-primary text-white hover:opacity-90"
          >
            View Users
          </button>

          <button
            onClick={() => navigate("/analytics")}
            className="w-full px-4 py-2 rounded-lg bg-blue-500 text-white hover:opacity-90"
          >
            Analytics
          </button>

          <button
            onClick={() => navigate("/settings")}
            className="w-full px-4 py-2 rounded-lg bg-purple-500 text-white hover:opacity-90"
          >
            Settings
          </button>
        </div>
      </div>
    </div>
  );
}
