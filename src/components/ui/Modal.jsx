import React from "react";

export default function Modal({ isOpen, onClose, title, children }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <div className="bg-bg-card p-6 rounded-lg w-11/12 max-w-md shadow-soft relative">
        <h2 className="text-xl font-bold text-white mb-4">{title}</h2>
        {children}
        <button
          className="absolute top-3 right-3 text-text-muted hover:text-white transition"
          onClick={onClose}
        >
          ✕
        </button>
      </div>
    </div>
  );
}
