import React, { useEffect, useState } from "react";
import Card from "../../components/ui/Card";
import LineChart from "../../components/charts/LineChart";
import BarChart from "../../components/charts/BarChart";
import PieChart from "../../components/charts/PieChart";

export default function Analytics() {
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeUsers: 0,
    inactiveUsers: 0,
    revenue: 0,
  });

  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    setUsers(storedUsers);

    const active = storedUsers.filter(u => u.status === "Active").length;
    const inactive = storedUsers.length - active;

    // 🔹 Fake revenue logic (₹1000 per active user)
    const revenue = active * 1000;

    setStats({
      totalUsers: storedUsers.length,
      activeUsers: active,
      inactiveUsers: inactive,
      revenue,
    });
  }, []);

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-white">Analytics</h1>

      {/* 🔹 Top Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card title="Revenue" value={`₹${stats.revenue}`} />
        <Card title="Total Users" value={stats.totalUsers} />
        <Card title="Active Users" value={stats.activeUsers} />
      </div>

      {/* 🔹 Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-bg-card p-6 rounded-lg shadow-soft">
          <h2 className="text-xl font-semibold mb-4 text-white">
            User Growth
          </h2>
          <LineChart
            data={[
              10,
              25,
              40,
              stats.totalUsers,
            ]}
          />
        </div>

        <div className="bg-bg-card p-6 rounded-lg shadow-soft">
          <h2 className="text-xl font-semibold mb-4 text-white">
            Revenue Stats
          </h2>
          <BarChart
            data={[
              stats.revenue / 4,
              stats.revenue / 2,
              stats.revenue,
            ]}
          />
        </div>

        <div className="bg-bg-card p-6 rounded-lg shadow-soft">
          <h2 className="text-xl font-semibold mb-4 text-white">
            User Status
          </h2>
          <PieChart
            data={[
              stats.activeUsers,
              stats.inactiveUsers,
            ]}
          />
        </div>
      </div>
    </div>
  );
}
