import React, { useEffect, useState, useContext } from "react";
import Button from "../../components/ui/Button";
import { AuthContext } from "../../context/AuthContext";

export default function Settings() {
  const { user, login } = useContext(AuthContext);

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (user) {
      setUsername(user.name || "");
      setEmail(user.email || "");
    }
  }, [user]);

  const handleSave = () => {
    if (!user) {
      alert("Session expired. Please login again.");
      return;
    }

    const updatedUser = { ...user, name: username, email };

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const updatedUsers = users.map((u) =>
      u.id === user.id ? updatedUser : u
    );

    localStorage.setItem("users", JSON.stringify(updatedUsers));
    login(updatedUser, localStorage.getItem("token"));

    alert("Settings updated successfully ✅");
  };

  return (
    <div className="p-4 md:p-6 space-y-8">
      <h1 className="text-2xl md:text-3xl font-bold text-white">
        Settings
      </h1>

      {/* Responsive Wrapper */}
      <div className="flex justify-center md:justify-start">
        <div className="w-full md:max-w-lg bg-bg-card p-5 md:p-6 rounded-lg space-y-4 shadow-soft">

          <h2 className="text-lg md:text-xl font-semibold text-white">
            Profile
          </h2>

          <input
            type="text"
            placeholder="Username"
            className="w-full p-2 md:p-3 rounded bg-bg-main text-white border border-white/10 
                       focus:outline-none focus:ring-2 focus:ring-primary"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full p-2 md:p-3 rounded bg-bg-main text-white border border-white/10 
                       focus:outline-none focus:ring-2 focus:ring-primary"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <div className="pt-2">
            <Button className="w-full md:w-fit" onClick={handleSave}>
              Save Changes
            </Button>
          </div>

        </div>
      </div>
    </div>
  );
}
