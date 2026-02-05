import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";

export default function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agree, setAgree] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!agree) {
      alert("Please accept Terms & Conditions");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    if (users.find((u) => u.email === email)) {
      alert("User already exists. Please login.");
      navigate("/login");
      return;
    }

    const newUser = {
      id: Date.now(),
      name,
      email,
      password,
      status: "Active",
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    alert("Account created successfully. Please login.");
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-bg-main">
      <div className="bg-bg-card p-8 rounded-lg shadow-soft w-full max-w-md">
        <h1 className="text-2xl font-bold text-white mb-6 text-center">
          Register
        </h1>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <Input
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <Input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <Input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <div className="flex items-center gap-2 text-sm text-gray-400">
            <input
              type="checkbox"
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
              className="accent-primary"
            />
            <span>
              I agree to the{" "}
              <span className="text-primary cursor-pointer hover:underline">
                Terms & Conditions
              </span>
            </span>
          </div>

          <Button type="submit" className="w-full">
            Register
          </Button>
        </form>

        <p className="text-sm text-gray-400 mt-4 text-center">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-primary cursor-pointer hover:underline"
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}
