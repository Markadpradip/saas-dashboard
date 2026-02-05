import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Button from "../../components/ui/Button";

export default function UserDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [user, setUser] = useState(null);

  // 🔹 Load user from localStorage
  useEffect(() => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const foundUser = users.find((u) => u.id === Number(id));
    setUser(foundUser);
  }, [id]);

  if (!user) {
    return (
      <div className="p-6 text-white">
        User not found ❌
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-white">User Details</h1>

      <div className="bg-bg-card p-6 rounded-lg shadow-soft space-y-4 max-w-lg">
        <p>
          <strong className="text-white">Name:</strong>{" "}
          <span className="text-text-muted">{user.name}</span>
        </p>

        <p>
          <strong className="text-white">Email:</strong>{" "}
          <span className="text-text-muted">{user.email}</span>
        </p>

        <p>
          <strong className="text-white">Status:</strong>{" "}
          <span
            className={`px-3 py-1 rounded-full text-sm ${
              user.status === "Active"
                ? "bg-green-500/30 text-green-400"
                : "bg-red-500/30 text-red-400"
            }`}
          >
            {user.status}
          </span>
        </p>

        <div className="flex gap-3">
          <Button onClick={() => navigate(`/users/edit/${user.id}`)}>
            Edit User
          </Button>
          <Button onClick={() => navigate("/users")}>
            Back
          </Button>
        </div>
      </div>
    </div>
  );
}
