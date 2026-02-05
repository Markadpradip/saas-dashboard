import React from "react";

export default function Card({ title, value, children }) {
  return (
    <div className="bg-bg-card p-6 rounded-lg shadow-soft flex flex-col justify-between">
      <div>
        <p className="text-text-muted text-sm">{title}</p>
        <h2 className="text-2xl font-bold text-white mt-1">{value}</h2>
      </div>
      {children && <div className="mt-4">{children}</div>}
    </div>
  );
}
