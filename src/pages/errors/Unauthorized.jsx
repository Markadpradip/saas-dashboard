import React from "react";
import { Link } from "react-router-dom";

export default function Unauthorized() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-bg-main text-white">
      <h1 className="text-5xl font-bold mb-4">403</h1>
      <p className="text-xl mb-6">Unauthorized access</p>
      <Link
        to="/"
        className="px-6 py-3 bg-primary rounded-md hover:bg-primary-hover transition"
      >
        Go Back
      </Link>
    </div>
  );
}
