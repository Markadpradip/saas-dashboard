import React, { useEffect, useState } from "react";
import Button from "../../components/ui/Button";

const initialUsers = [
  { id: 1, name: "Pradip Markad", email: "john@example.com", status: "Active" },
  { id: 2, name: "Pravin Khandare", email: "jane@example.com", status: "Inactive" },
  { id: 3, name: "Durgesh Kshirsagar", email: "durgesh@example.com", status: "Active" },
  { id: 4, name: "Aditya Pawar", email: "mike@example.com", status: "Active" },
];

export default function UsersList() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showAdd, setShowAdd] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("Active");

  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem("users"));
    if (storedUsers) setUsers(storedUsers);
    else {
      localStorage.setItem("users", JSON.stringify(initialUsers));
      setUsers(initialUsers);
    }
  }, []);

  const saveUsers = (updatedUsers) => {
    setUsers(updatedUsers);
    localStorage.setItem("users", JSON.stringify(updatedUsers));
  };

  const handleAddUser = () => {
    if (!name || !email) return alert("Please fill all fields");

    saveUsers([
      ...users,
      { id: Date.now(), name, email, status },
    ]);

    setName("");
    setEmail("");
    setStatus("Active");
    setShowAdd(false);
  };

  return (
    <div className="p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-white">Users</h1>
        <Button className="w-full sm:w-auto" onClick={() => setShowAdd(true)}>
          Add User
        </Button>
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto bg-bg-card rounded-xl shadow-soft">
        <table className="min-w-full divide-y divide-white/10">
          <thead>
            <tr className="text-left text-text-muted uppercase text-xs">
              <th className="px-6 py-3">Name</th>
              <th className="px-6 py-3">Email</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-bg-hover">
                <td className="px-6 py-4 text-white">{user.name}</td>
                <td className="px-6 py-4 text-text-muted break-all">
                  {user.email}
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      user.status === "Active"
                        ? "bg-green-500/30 text-green-400"
                        : "bg-red-500/30 text-red-400"
                    }`}
                  >
                    {user.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <Button
                    className="px-3 py-1 text-sm"
                    onClick={() => setSelectedUser(user)}
                  >
                    View
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-4">
        {users.map((user) => (
          <div
            key={user.id}
            className="bg-bg-card p-4 rounded-xl shadow-soft space-y-2"
          >
            <div>
              <p className="text-white font-semibold">{user.name}</p>
              <p className="text-text-muted text-sm break-all">{user.email}</p>
            </div>

            <span
              className={`inline-block px-3 py-1 rounded-full text-xs ${
                user.status === "Active"
                  ? "bg-green-500/30 text-green-400"
                  : "bg-red-500/30 text-red-400"
              }`}
            >
              {user.status}
            </span>

            <Button
              className="w-full text-sm mt-2"
              onClick={() => setSelectedUser(user)}
            >
              View Details
            </Button>
          </div>
        ))}
      </div>

      {/* View User Modal */}
      {selectedUser && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-bg-card p-6 rounded-xl w-full max-w-md space-y-3">
            <h2 className="text-xl font-bold text-white">User Details</h2>
            <p className="text-white"><b>Name:</b> {selectedUser.name}</p>
            <p className="text-white break-all"><b>Email:</b> {selectedUser.email}</p>
            <p className="text-white"><b>Status:</b> {selectedUser.status}</p>
            <Button className="w-full" onClick={() => setSelectedUser(null)}>
              Close
            </Button>
          </div>
        </div>
      )}

      {/* Add User Modal */}
      {showAdd && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-bg-card p-6 rounded-xl w-full max-w-md space-y-4">
            <h2 className="text-xl font-bold text-white">Add User</h2>

            <input
              className="w-full p-2 rounded bg-bg-main text-white border border-white/10"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              className="w-full p-2 rounded bg-bg-main text-white border border-white/10"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <select
              className="w-full p-2 rounded bg-bg-main text-white border border-white/10"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option>Active</option>
              <option>Inactive</option>
            </select>

            <div className="flex flex-col sm:flex-row gap-2">
              <Button className="w-full" onClick={handleAddUser}>Add</Button>
              <Button className="w-full" onClick={() => setShowAdd(false)}>
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
