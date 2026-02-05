import React from "react";

export default function Input({ type = "text", placeholder = "", ...props }) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      className="w-full p-3 rounded-md bg-bg-main border border-white/10 text-white placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary transition"
      {...props}
    />
  );
}
